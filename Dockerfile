# syntax=docker/dockerfile:1

# M-AI HMS VP — compiled Cython distribution.
# The addons directory ships 55 Cython .so files and 4 JSON manifests,
# with zero .py addon sources. The Odoo 18 manifest loader is patched at
# image build so it can read __manifest__.json.
FROM odoo:18.0

ARG MAI_HMS_VP_VERSION=1.4.0

LABEL org.opencontainers.image.title="M-AI HMS VP" \
      org.opencontainers.image.description="Compiled Cython release of M-AI HMS for Odoo 18" \
      org.opencontainers.image.source="https://github.com/prihadi-r/mai_hms_vp" \
      org.opencontainers.image.version="${MAI_HMS_VP_VERSION}" \
      org.opencontainers.image.licenses="LicenseRef-MAI-Commercial"

USER root
COPY LICENSE.md /opt/mai-hms/LICENSE.md
COPY odoo.conf /etc/odoo/odoo.conf
COPY addons /mnt/extra-addons
COPY docker/patch-odoo-manifest-loader.sh /usr/local/bin/mai-hms-patch-manifest
RUN bash /usr/local/bin/mai-hms-patch-manifest \
    && rm -f /usr/local/bin/mai-hms-patch-manifest \
    && chown -R odoo:odoo /mnt/extra-addons
USER odoo

EXPOSE 8069
