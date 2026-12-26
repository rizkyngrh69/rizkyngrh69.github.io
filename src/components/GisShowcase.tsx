import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container, Modal, IconButton } from '@mui/material';

type GisCategory = 'all' | 'cartography' | 'remote-sensing' | 'climate';

interface GisExhibit {
  label: string;
  src: string;
  caption: string;
}

interface GisWorkItem {
  id: string;
  year: string;
  category: Exclude<GisCategory, 'all'>;
  areaMeta: string;
  title: string;
  description: string;
  source: string;
  tools: string[];
  exhibits: GisExhibit[];
}

const gisTools = [
  'QGIS',
  'ArcMap & ArcGIS Pro',
  'Google Earth Engine',
  'PostGIS',
  'GeoServer',
  'RStudio',
  'Landsat-8 & Sentinel-2',
];

const gisWorks: GisWorkItem[] = [
  {
    id: 'bandung-uhi-vegetation',
    year: '2023',
    category: 'remote-sensing',
    areaMeta: 'Bandung City · 1:25,000',
    title: 'Urban Heat Island & Vegetation Density',
    description:
      'Mapped Bandung City UHI zones and vegetation density from Landsat-8 imagery using ArcMap Raster Calculator, then ran linear regression on point-extracted cells (y = -9.0977x + 0.3784, R² = 0.1486).',
    source: 'Landsat-8, BIG Portal, BMKG',
    tools: ['ArcMap', 'Landsat-8', 'Raster Calculator', 'Excel'],
    exhibits: [
      {
        label: 'UHI Map',
        src: '/UHI-map.png',
        caption: 'Urban Heat Island Map of Bandung City (2022) classified into Non-UHI and UHI tiers 1–3 at 1:25,000 scale.',
      },
      {
        label: 'Vegetation Density',
        src: '/gis/bandung-vegetation-density.png',
        caption: 'Vegetation Density Map of Bandung City (2022) derived from Landsat-8 spectral indices (Very Low to High).',
      },
      {
        label: 'Regression Plot',
        src: '/gis/bandung-uhi-correlation.png',
        caption: 'Point-extracted raster correlation between vegetation density and UHI intensity (y = -9.0977x + 0.3784, R² = 0.1486).',
      },
    ],
  },
  {
    id: 'west-java-flood-vulnerability',
    year: '2022',
    category: 'cartography',
    areaMeta: 'West Java · 1:500,000',
    title: 'Flood Vulnerability Map of West Java',
    description:
      'Classified flood susceptibility across West Java Province into four tiers (Very Low to High) using geospatial terrain data from BIG and meteorological records from BMKG.',
    source: 'tanahair.indonesia.go.id & dataonline.bmkg.go.id',
    tools: ['ArcMap', 'Hazard Zoning', 'Cartography', 'BMKG Data'],
    exhibits: [
      {
        label: 'Vulnerability Map',
        src: '/gis/flood-vulnerability-west-java.png',
        caption: 'Flood Vulnerability Map of West Java (2018 baseline) compiled at 1:500,000 scale with administrative inset.',
      },
    ],
  },
  {
    id: 'land-capability-qgis',
    year: '2022',
    category: 'cartography',
    areaMeta: 'QGIS · KMP_lahan Matrix',
    title: 'Land Capability & Land Cover Assessment',
    description:
      'Assessed land capability classes (KMP_lahan) across land covers in QGIS using weighted scoring over slope, soil texture, soil depth, and drainage.',
    source: 'LC_2014 & Soil/Terrain Attribute Layers',
    tools: ['QGIS', 'Spatial Scoring', 'Vector Overlay'],
    exhibits: [
      {
        label: 'Capability Map',
        src: '/LULC.png',
        caption: 'Peta Kemampuan Lahan delineating classified land capability polygons (I,l0-II,t1 through VII,l5-I,t).',
      },
      {
        label: 'Scoring Matrix',
        src: '/gis/land-capability-table.png',
        caption: 'Tabel 1 comparison matrix linking land cover classes (LC_2014) with slope, texture, depth, drainage, and KMP_lahan.',
      },
    ],
  },
  {
    id: 'sst-anomaly-southern-java',
    year: '2022',
    category: 'climate',
    areaMeta: 'Southern Java · 105°E–115°E',
    title: 'Sea Surface Temperature Anomaly',
    description:
      'Visualized Sea Surface Temperature anomalies (-3°C to +3°C) and contour gradients across southern Java waters (7°S–15°S) with four targeted monitoring domains.',
    source: 'Marine Climatology Research Dataset',
    tools: ['Climate Analysis', 'Contour Mapping', 'Oceanography'],
    exhibits: [
      {
        label: 'SST Contour Map',
        src: '/sea%20surface.png',
        caption: 'Spatial distribution of Sea Surface Temperature anomalies across 105°E–115°E, 7°S–15°S with study zones 1–4.',
      },
    ],
  },
  {
    id: 'atmospheric-pollutants-rstudio',
    year: '2023',
    category: 'climate',
    areaMeta: 'RStudio · April Series',
    title: 'Air Pollutant & Meteorology Time Series',
    description:
      'Modeled how air temperature and humidity relate to atmospheric PM2.5, O₃, and NO₂ concentrations in RStudio, including diurnal and weekday 95% confidence profiles.',
    source: 'Atmospheric & Meteorological Monitoring Series',
    tools: ['RStudio', 'Time Series', 'Air Quality'],
    exhibits: [
      {
        label: 'NO₂ / O₃ Series',
        src: '/gis/air-quality-timeseries.png',
        caption: 'Synchronized April time series comparing NO₂, O₃, air temperature (TempAir), and relative humidity (HumAir).',
      },
      {
        label: 'PM2.5 Profiles',
        src: '/gis/pm25-temporal-profile.png',
        caption: 'Hourly, monthly, and weekday PM2.5 concentration profiles showing mean values and 95% confidence intervals.',
      },
    ],
  },
  {
    id: 'gee-qgis-spatial-workflows',
    year: '2023',
    category: 'remote-sensing',
    areaMeta: 'West Java & Bandung',
    title: 'Earth Engine, Network & 3D GIS Workflows',
    description:
      'Built Sentinel-2 harmonized surface reflectance composites in Google Earth Engine, road-network service area analysis in QGIS, and 3D spatial density surfaces.',
    source: 'Copernicus Sentinel-2 SR & Bandung Road Network',
    tools: ['Google Earth Engine', 'QGIS Network', 'Sentinel-2', '3D GIS'],
    exhibits: [
      {
        label: 'Earth Engine',
        src: '/gis/gee-sentinel2-westjava.png',
        caption: 'Google Earth Engine JavaScript workflow filtering and compositing COPERNICUS/S2_SR_HARMONIZED over West Java.',
      },
      {
        label: 'QGIS Network',
        src: '/gis/qgis-network-analysis.png',
        caption: 'QGIS road network service-area accessibility modeling across Bandung urban street segments.',
      },
      {
        label: '3D Density',
        src: '/gis/spatial-3d-density.png',
        caption: '3D spatial density heatmap visualization combining interpolated surface gradients with building footprints and POIs.',
      },
    ],
  },
];

const filterOptions: { key: GisCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'cartography', label: 'Cartography' },
  { key: 'remote-sensing', label: 'Remote Sensing' },
  { key: 'climate', label: 'Climate' },
];

const GisShowcase: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState<GisCategory>('all');
  const [activeExhibitByWork, setActiveExhibitByWork] = useState<Record<string, number>>({});
  const [lightboxState, setLightboxState] = useState<{ workId: string; exhibitIndex: number } | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.06 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const filteredWorks =
    activeFilter === 'all'
      ? gisWorks
      : gisWorks.filter((work) => work.category === activeFilter);

  const selectedLightboxWork = lightboxState
    ? gisWorks.find((w) => w.id === lightboxState.workId) || null
    : null;

  const selectedLightboxExhibit =
    selectedLightboxWork && lightboxState
      ? selectedLightboxWork.exhibits[lightboxState.exhibitIndex] || selectedLightboxWork.exhibits[0]
      : null;

  useEffect(() => {
    if (!lightboxState || !selectedLightboxWork || selectedLightboxWork.exhibits.length <= 1) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                exhibitIndex: (prev.exhibitIndex + 1) % selectedLightboxWork.exhibits.length,
              }
            : null
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                exhibitIndex:
                  (prev.exhibitIndex - 1 + selectedLightboxWork.exhibits.length) %
                  selectedLightboxWork.exhibits.length,
              }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxState, selectedLightboxWork]);

  const getActiveExhibitIndex = (workId: string) => activeExhibitByWork[workId] ?? 0;

  return (
    <Box
      component="section"
      id="gis-portfolio"
      ref={sectionRef}
      sx={{
        pt: { xs: 10, md: 14 },
        pb: { xs: 10, md: 14 },
        bgcolor: 'transparent',
        position: 'relative',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(14px)',
        transition: 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <Container
        disableGutters
        maxWidth={false}
        sx={{ maxWidth: '1000px', mx: 'auto', px: { xs: 2, md: 4 } }}
      >
        {/* Section Header */}
        <Box sx={{ maxWidth: '66ch', mb: { xs: 5, md: 6 } }}>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '2.2rem', md: '3rem' },
              color: 'white',
              letterSpacing: '-0.025em',
              mb: 2,
            }}
          >
            GIS &amp; Spatial Analysis
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.72)',
              fontSize: { xs: '1rem', md: '1.06rem' },
              lineHeight: 1.65,
              mb: 2,
            }}
          >
            Cartography, satellite remote sensing, spatial scoring, and climate analysis from my
            B.Sc. in Geophysics &amp; Meteorology (IPB University) and applied GIS work.
          </Typography>
          <Typography
            sx={{
              color: 'rgba(255, 255, 255, 0.48)',
              fontSize: '0.88rem',
              lineHeight: 1.6,
            }}
          >
            {gisTools.join(' · ')}
          </Typography>
        </Box>

        {/* Quiet Editorial Filter Tabs */}
        <Box
          role="tablist"
          aria-label="Filter GIS portfolio by discipline"
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: { xs: 2.5, md: 3.5 },
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            mb: { xs: 5, md: 7 },
          }}
        >
          {filterOptions.map((option) => {
            const isSelected = activeFilter === option.key;
            return (
              <Box
                key={option.key}
                component="button"
                type="button"
                role="tab"
                id={`gis-filter-${option.key}`}
                aria-selected={isSelected}
                onClick={() => setActiveFilter(option.key)}
                sx={{
                  cursor: 'pointer',
                  fontFamily: 'inherit',
                  background: 'none',
                  border: 'none',
                  borderBottom: isSelected ? '2px solid #ffffff' : '2px solid transparent',
                  pb: 1.5,
                  mb: '-1px',
                  fontSize: '0.92rem',
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
                  transition: 'color 0.2s ease, border-color 0.2s ease',
                  '&:hover': {
                    color: '#ffffff',
                  },
                }}
              >
                {option.label}
              </Box>
            );
          })}
        </Box>

        {/* Borderless Editorial Gallery Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            columnGap: { xs: 4, md: 5 },
            rowGap: { xs: 7, md: 9 },
          }}
        >
          {filteredWorks.map((work) => {
            const activeIdx = getActiveExhibitIndex(work.id);
            const activeExhibit = work.exhibits[activeIdx] || work.exhibits[0];

            return (
              <Box
                key={work.id}
                component="article"
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Flush Hairline Map Plate */}
                <Box
                  component="button"
                  type="button"
                  aria-label={`Inspect ${work.title} — ${activeExhibit.label}`}
                  onClick={() =>
                    setLightboxState({ workId: work.id, exhibitIndex: activeIdx })
                  }
                  sx={{
                    width: '100%',
                    aspectRatio: '16 / 10',
                    p: 0,
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    bgcolor: '#ffffff',
                    cursor: 'zoom-in',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                    transition: 'border-color 0.25s ease',
                    '&:hover': {
                      borderColor: 'rgba(255, 255, 255, 0.34)',
                    },
                    '&:hover img': {
                      transform: 'scale(1.02)',
                    },
                  }}
                >
                  <Box
                    component="img"
                    src={activeExhibit.src}
                    alt={`${work.title} — ${activeExhibit.label}`}
                    sx={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      display: 'block',
                      transition: 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </Box>

                {/* Quiet Inline Exhibit Switcher */}
                {work.exhibits.length > 1 && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      mb: 1.5,
                      flexWrap: 'wrap',
                    }}
                  >
                    {work.exhibits.map((exhibit, idx) => {
                      const isActive = idx === activeIdx;
                      return (
                        <Box
                          key={exhibit.label}
                          component="button"
                          type="button"
                          onClick={() =>
                            setActiveExhibitByWork((prev) => ({ ...prev, [work.id]: idx }))
                          }
                          sx={{
                            cursor: 'pointer',
                            fontFamily: 'inherit',
                            background: 'none',
                            border: 'none',
                            borderBottom: isActive
                              ? '1px solid rgba(255, 255, 255, 0.85)'
                              : '1px solid transparent',
                            p: 0,
                            pb: 0.3,
                            fontSize: '0.8rem',
                            fontWeight: isActive ? 600 : 400,
                            color: isActive ? '#ffffff' : 'rgba(255, 255, 255, 0.48)',
                            transition: 'color 0.2s ease, border-color 0.2s ease',
                            '&:hover': {
                              color: '#ffffff',
                            },
                          }}
                        >
                          {exhibit.label}
                        </Box>
                      );
                    })}
                  </Box>
                )}

                {/* Title + Tabular Year */}
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 2,
                    mb: 0.5,
                  }}
                >
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: '1.22rem',
                      fontWeight: 600,
                      color: '#ffffff',
                      letterSpacing: '-0.015em',
                      lineHeight: 1.3,
                    }}
                  >
                    {work.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.48)',
                      fontSize: '0.85rem',
                      fontWeight: 500,
                      fontVariantNumeric: 'tabular-nums',
                      flexShrink: 0,
                    }}
                  >
                    {work.year}
                  </Typography>
                </Box>

                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.48)',
                    fontSize: '0.84rem',
                    mb: 1.5,
                  }}
                >
                  {work.areaMeta}
                </Typography>

                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.74)',
                    fontSize: '0.95rem',
                    lineHeight: 1.65,
                    mb: 1.75,
                  }}
                >
                  {work.description}
                </Typography>

                <Typography
                  sx={{
                    color: 'rgba(255, 255, 255, 0.46)',
                    fontSize: '0.82rem',
                    mt: 'auto',
                  }}
                >
                  {work.tools.join(' · ')}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Container>

      {/* High-Resolution Lightbox Modal */}
      <Modal
        open={Boolean(selectedLightboxWork && selectedLightboxExhibit)}
        onClose={() => setLightboxState(null)}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(8px)',
          p: { xs: 2, md: 4 },
          zIndex: 9999,
        }}
      >
        <Box
          role="dialog"
          aria-modal="true"
          aria-label={selectedLightboxWork?.title || 'GIS map viewer'}
          sx={{
            position: 'relative',
            maxWidth: '1080px',
            width: '100%',
            maxHeight: '92vh',
            overflowY: 'auto',
            bgcolor: '#111111',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            borderRadius: '14px',
            p: { xs: 2, md: 3 },
            outline: 'none',
          }}
        >
          {selectedLightboxWork && selectedLightboxExhibit && lightboxState && (
            <>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 2,
                  mb: 2,
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.5)',
                      fontSize: '0.82rem',
                      fontVariantNumeric: 'tabular-nums',
                      mb: 0.5,
                    }}
                  >
                    {selectedLightboxWork.areaMeta} · {selectedLightboxWork.year}
                  </Typography>
                  <Typography
                    variant="h3"
                    sx={{
                      color: '#ffffff',
                      fontSize: { xs: '1.15rem', md: '1.4rem' },
                      fontWeight: 600,
                    }}
                  >
                    {selectedLightboxWork.title}
                  </Typography>
                </Box>

                <IconButton
                  onClick={() => setLightboxState(null)}
                  aria-label="Close map viewer"
                  sx={{
                    color: '#ffffff',
                    bgcolor: 'rgba(255, 255, 255, 0.08)',
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.16)' },
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </IconButton>
              </Box>

              {selectedLightboxWork.exhibits.length > 1 && (
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 2.5,
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    mb: 2,
                  }}
                >
                  {selectedLightboxWork.exhibits.map((exhibit, idx) => {
                    const isCurrent = idx === lightboxState.exhibitIndex;
                    return (
                      <Box
                        key={exhibit.label}
                        component="button"
                        type="button"
                        onClick={() =>
                          setLightboxState({
                            workId: selectedLightboxWork.id,
                            exhibitIndex: idx,
                          })
                        }
                        sx={{
                          cursor: 'pointer',
                          fontFamily: 'inherit',
                          background: 'none',
                          border: 'none',
                          borderBottom: isCurrent
                            ? '2px solid #ffffff'
                            : '2px solid transparent',
                          pb: 1,
                          mb: '-1px',
                          fontSize: '0.84rem',
                          fontWeight: isCurrent ? 600 : 400,
                          color: isCurrent ? '#ffffff' : 'rgba(255, 255, 255, 0.55)',
                          transition: 'color 0.2s ease',
                          '&:hover': { color: '#ffffff' },
                        }}
                      >
                        {exhibit.label}
                      </Box>
                    );
                  })}
                </Box>
              )}

              <Box
                sx={{
                  bgcolor: '#ffffff',
                  borderRadius: '10px',
                  p: { xs: 1, md: 1.5 },
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box
                  component="img"
                  src={selectedLightboxExhibit.src}
                  alt={selectedLightboxExhibit.caption}
                  sx={{
                    width: '100%',
                    maxHeight: '64vh',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </Box>

              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.84)',
                  fontSize: '0.94rem',
                  lineHeight: 1.6,
                  mb: 0.5,
                }}
              >
                {selectedLightboxExhibit.caption}
              </Typography>
              <Typography
                sx={{
                  color: 'rgba(255, 255, 255, 0.48)',
                  fontSize: '0.8rem',
                }}
              >
                Source: {selectedLightboxWork.source}
              </Typography>
            </>
          )}
        </Box>
      </Modal>
    </Box>
  );
};

export default GisShowcase;
