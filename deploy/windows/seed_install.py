"""Seed operasional + migrasi data legacy setelah instalasi/upgrade.

Dijalankan oleh `scripts/init_db.sh` melalui Odoo shell setelah chart akuntansi
siap. Idempoten untuk instalasi bersih maupun upgrade database lama.
"""
from odoo.addons.mai_hms_ops.hooks import _ensure_housekeeping_partners, _seed_door_lock, _seed_efaktur, _seed_messaging, _seed_ota, _seed_payment_gateway, _seed_pos_setup, _seed_pos_transactions


def has_table(env, table_name):
    env.cr.execute("SELECT to_regclass(%s)", (table_name,))
    return bool(env.cr.fetchone()[0])


def migrate_legacy_inventory(env):
    if not has_table(env, 'mai_inventory_item'):
        return 0
    env.cr.execute("""
        SELECT product_id, stock_location_id, name, code, category, unit, on_hand, par, unit_cost
          FROM mai_inventory_item
         WHERE active IS NOT FALSE AND product_id IS NOT NULL
         ORDER BY id
    """)
    rows = env.cr.fetchall()
    Product = env['product.product'].sudo()
    Location = env['stock.location'].sudo()
    Quant = env['stock.quant'].sudo()
    Orderpoint = env['stock.warehouse.orderpoint'].sudo()
    Category = env['product.category'].sudo()
    migrated = 0
    for product_id, location_id, name, code, category_name, unit, on_hand, par, unit_cost in rows:
        product = Product.browse(product_id).exists()
        if not product:
            continue
        vals = {'mai_inventory': True}
        if code and not product.default_code:
            vals['default_code'] = code
        if unit:
            uom = product._mai_uom_for_unit(unit)
            if uom:
                vals['mai_inventory_uom_id'] = uom.id
        location = Location.browse(location_id).exists() if location_id else Location
        if location:
            vals['mai_inventory_location_id'] = location.id
        if category_name:
            category = Category.search([('name', '=', category_name)], limit=1) or Category.create({'name': category_name})
            if not product.categ_id or product.categ_id.name == 'All':
                vals['categ_id'] = category.id
        if unit_cost:
            vals['standard_price'] = unit_cost
        product.product_tmpl_id.write(vals)
        if location and not Quant.search_count([
            ('product_id', '=', product.id), ('location_id', '=', location.id), ('company_id', '=', location.company_id.id),
        ]):
            if on_hand:
                Quant._update_available_quantity(product, location, float(on_hand or 0))
        if location and par and not Orderpoint.search_count([
            ('product_id', '=', product.id), ('location_id', '=', location.id),
        ]):
            warehouse = env['stock.warehouse'].sudo().search([('lot_stock_id', '=', location.id)], limit=1) or env['stock.warehouse'].sudo().search([], limit=1)
            if warehouse:
                Orderpoint.create({
                    'warehouse_id': warehouse.id,
                    'location_id': location.id,
                    'product_id': product.id,
                    'product_min_qty': par,
                    'product_max_qty': par,
                    'qty_multiple': 1.0,
                })
        migrated += 1
    return migrated


def migrate_legacy_loyalty(env):
    if not has_table(env, 'mai_loyalty_transaction'):
        return 0
    if env['loyalty.history'].sudo().search_count([]):
        return 0
    env.cr.execute("""
        SELECT member_id, points, description, reservation_id
          FROM mai_loyalty_transaction
         ORDER BY id
    """)
    rows = env.cr.fetchall()
    History = env['loyalty.history'].sudo()
    migrated = 0
    for member_id, points, description, reservation_id in rows:
        member = env['mai.member'].sudo().browse(member_id).exists()
        if not member or not member.loyalty_card_id:
            continue
        History.create({
            'card_id': member.loyalty_card_id.id,
            'company_id': member.property_id.company_id.id,
            'description': description or 'Mutasi loyalitas legacy',
            'issued': max(points, 0),
            'used': max(-points, 0),
            'order_model': 'mai.reservation' if reservation_id else False,
            'order_id': reservation_id or False,
        })
        migrated += 1
    for member in env['mai.member'].sudo().search([]):
        if member.loyalty_card_id:
            total = sum(
                (history.issued or 0) - (history.used or 0)
                for history in History.search([('card_id', '=', member.loyalty_card_id.id)])
            )
            member.loyalty_card_id.points = total
    return migrated


property_record = env['mai.property'].sudo().search([], limit=1)
if property_record:
    _ensure_housekeeping_partners(env, property_record)
if property_record:
    _seed_pos_setup(env, property_record)
    _seed_pos_transactions(env, property_record)
    _seed_door_lock(env, property_record)
    _seed_messaging(env, property_record)
    _seed_efaktur(env, property_record)
    _seed_ota(env, property_record)
    _seed_payment_gateway(env, property_record)
    env['mai.reservation'].sudo().action_backfill_legacy_payments()
    env['mai.member'].sudo().action_sync_loyalty()
    migrated_loyalty = migrate_legacy_loyalty(env)
    env['mai.member'].sudo().action_seed_base_loyalty_history()
    migrated_inventory = migrate_legacy_inventory(env)
    for model_name in ['mai.report.metric', 'mai.report.forecast', 'mai.report.heatmap.cell', 'mai.report.pace']:
        env[model_name].sudo().search([]).unlink()
    env.cr.commit()
    print('M-AI HMS: seed POS/pembayaran/loyalty selesai; migrasi inventory=%s loyalty=%s.' % (migrated_inventory, migrated_loyalty))
else:
    print('M-AI HMS: properti belum tersedia; seed POS dilewati.')
