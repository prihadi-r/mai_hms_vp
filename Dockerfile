# syntax=docker/dockerfile:1

# The Odoo base image declares /mnt/extra-addons as a VOLUME.  Metadata is
# generated in a separate stage, then copied into the final image, so the
# generated metadata survives the image build.
FROM odoo:18.0 AS metadata

COPY --chown=odoo:odoo addons /opt/mai-hms/addons
COPY --chown=odoo:odoo docker/generate-metadata.sh /usr/local/bin/mai-hms-generate-metadata

RUN bash /usr/local/bin/mai-hms-generate-metadata /opt/mai-hms/addons

FROM odoo:18.0

ARG MAI_HMS_VP_VERSION=1.0.1

LABEL org.opencontainers.image.title="M-AI HMS VP" \
      org.opencontainers.image.description="Compiled Cython release of M-AI HMS for Odoo 18" \
      org.opencontainers.image.source="https://github.com/prihadi-r/mai_hms_vp" \
      org.opencontainers.image.version="${MAI_HMS_VP_VERSION}" \
      org.opencontainers.image.licenses="LicenseRef-MAI-Commercial"

COPY LICENSE.md /opt/mai-hms/LICENSE.md
COPY odoo.conf /etc/odoo/odoo.conf
COPY --from=metadata --chown=odoo:odoo /opt/mai-hms/addons /mnt/extra-addons

EXPOSE 8069
