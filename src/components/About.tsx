import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Grid, Container } from '@mui/material';

const experiences = [
  {
    year: '2024 - Present',
    title: 'Fullstack Developer',
    company: 'PT Kereta Api Indonesia',
    description:
      'Developing GIS and mapping applications & dashboard. Working with spatial data visualization, interactive maps, and location-based services while building scalable fullstack solutions for railway infrastructure management.',
  },
  {
    year: '2024 - 2025',
    title: 'Machine Learning Cohort',
    company: 'Bangkit Academy',
    description:
      'Participated in an intensive machine learning bootcamp focusing on data science, artificial intelligence, and deep learning. Gained hands-on experience with Python, TensorFlow, model training, and deployment while working on real-world ML projects.',
  },
  {
    year: '2023 - 2024',
    title: 'Research Assistant',
    company: 'BRIN - Bandung',
    description:
      'Conducted scientific research and data analysis in support of national research initiatives. Collaborated with senior researchers on data collection, statistical analysis, and research documentation while contributing to ongoing scientific projects.',
  },
  {
    year: '2023',
    title: 'GIS Analyst Intern',
    company: 'MAPID - Bandung',
    description:
      'Applied geospatial analysis and mapping techniques to solve real-world problems. Worked with GIS software, spatial databases, and remote sensing data to create detailed maps and perform spatial analysis for various mapping projects.',
  },
  {
    year: '2020 - 2024',
    title: 'Natural Science Student',
    company: 'Bogor Institute of Agriculture',
    description:
      'Completed undergraduate studies in Natural Science with focus on analytical thinking, research methodology, and problem-solving. Developed strong foundation in mathematics, statistics, and scientific principles that support technical development work.',
  },
];

const About: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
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

  return (
    <Box
      component="section"
      id="about"
      ref={sectionRef}
      sx={{
        pt: { xs: 4, md: 8 },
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
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
            mb: { xs: 6, md: 8 },
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              fontSize: { xs: '2.2rem', md: '3rem' },
              color: '#ffffff',
              letterSpacing: '-0.025em',
            }}
          >
            Experience
          </Typography>
          <Box
            component="a"
            href="https://docs.google.com/document/d/1vVsxLF549FLbQDgfrKv-XvGdnTvUHOa2h6yYtQvwrLI/edit?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.2,
              textDecoration: 'none',
              bgcolor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: 'rgba(255, 255, 255, 0.9)',
              px: 3,
              py: 1.2,
              borderRadius: '10px',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
              '&:hover': {
                opacity: 1,
                bgcolor: 'rgba(255, 255, 255, 0.08)',
                borderColor: 'rgba(255, 255, 255, 0.28)',
                color: '#ffffff',
              },
            }}
          >
            Request CV →
          </Box>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 5, md: 6 } }}>
          {experiences.map((exp, index) => (
            <Box
              key={index}
              sx={{
                borderBottom:
                  index < experiences.length - 1 ? '1px solid rgba(255, 255, 255, 0.08)' : 'none',
                pb: index < experiences.length - 1 ? { xs: 5, md: 6 } : 0,
              }}
            >
              <Grid container spacing={{ xs: 2, md: 5 }} alignItems="flex-start">
                <Grid item xs={12} md={3}>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.5)',
                      fontWeight: 500,
                      fontSize: '0.9rem',
                      fontVariantNumeric: 'tabular-nums',
                      pt: { md: 0.4 },
                    }}
                  >
                    {exp.year}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography
                    variant="h3"
                    sx={{
                      fontSize: { xs: '1.3rem', md: '1.5rem' },
                      fontWeight: 600,
                      mb: 1.5,
                      color: '#ffffff',
                      lineHeight: 1.25,
                      letterSpacing: '-0.015em',
                    }}
                  >
                    {exp.title}
                  </Typography>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.72)',
                      lineHeight: 1.65,
                      fontSize: '0.98rem',
                    }}
                  >
                    {exp.description}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.86)',
                      fontWeight: 500,
                      fontSize: '0.98rem',
                      textAlign: { md: 'right' },
                      pt: { md: 0.3 },
                    }}
                  >
                    {exp.company}
                  </Typography>
                </Grid>
              </Grid>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default About;
