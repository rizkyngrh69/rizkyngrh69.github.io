import React from 'react';
import { Box, Typography, Container } from '@mui/material';

const Hero: React.FC = () => {
  return (
    <Box
      component="section"
      sx={{
        minHeight: '92vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'transparent',
        position: 'relative',
        pt: { xs: 16, md: 20 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Container
        disableGutters
        maxWidth={false}
        sx={{ maxWidth: '1000px', mx: 'auto', px: { xs: 2, md: 4 }, position: 'relative', zIndex: 10 }}
      >
        <Typography
          sx={{
            fontSize: { xs: '0.95rem', md: '1rem' },
            color: 'rgba(255, 255, 255, 0.65)',
            fontWeight: 500,
            mb: { xs: 2.5, md: 3 },
          }}
        >
          Hi, I'm{' '}
          <Box component="span" sx={{ color: '#ffffff', fontWeight: 600 }}>
            Rizky Nugraha
          </Box>
        </Typography>

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '2.8rem', sm: '4rem', md: '5rem', lg: '5.6rem' },
            fontWeight: 700,
            mb: { xs: 4, md: 5 },
            lineHeight: 1.08,
            letterSpacing: '-0.03em',
            color: '#ffffff',
            textWrap: 'balance',
          }}
        >
          Fullstack Dev, GIS Engineer.
        </Typography>

        <Box sx={{ mb: { xs: 4, md: 5 }, display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Typography
            sx={{
              fontSize: { xs: '1.2rem', md: '1.45rem' },
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.92)',
              letterSpacing: '-0.015em',
            }}
          >
            I focus on building your MVP.
          </Typography>
          <Typography
            sx={{
              fontSize: { xs: '1.2rem', md: '1.45rem' },
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.62)',
              letterSpacing: '-0.015em',
            }}
          >
            You focus on growing it fast.
          </Typography>
        </Box>

        <Typography
          sx={{
            fontSize: { xs: '1rem', md: '1.125rem' },
            color: 'rgba(255, 255, 255, 0.72)',
            lineHeight: 1.7,
            fontWeight: 400,
            maxWidth: '62ch',
          }}
        >
          Developer with{' '}
          <Box component="span" sx={{ color: '#ffffff', fontWeight: 600 }}>
            2+ years
          </Box>{' '}
          of experience building web and desktop applications, focused on{' '}
          <Box component="span" sx={{ color: '#ffffff', fontWeight: 600 }}>
            fast MVP delivery
          </Box>{' '}
          using modern tech to ensure scalable, efficient solutions.
        </Typography>
      </Container>
    </Box>
  );
};

export default Hero;
