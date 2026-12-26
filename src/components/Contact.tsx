import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container } from '@mui/material';

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/rizkyngrh23' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/rizkyngrh23' },
  { label: 'Twitter', href: 'https://twitter.com/rizkyngrh23' },
  { label: 'Instagram', href: 'https://instagram.com/rizkyngrh23' },
];

const Contact: React.FC = () => {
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
      id="contact"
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
        <Typography
          variant="h2"
          sx={{
            mb: { xs: 4, md: 6 },
            fontWeight: 700,
            fontSize: { xs: '2.2rem', md: '3rem' },
            color: '#ffffff',
            letterSpacing: '-0.025em',
          }}
        >
          Let's Connect
        </Typography>

        <Box sx={{ mb: { xs: 6, md: 7 } }}>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.8)',
              mb: 2,
              fontSize: { xs: '1.05rem', md: '1.2rem' },
              lineHeight: 1.6,
              fontWeight: 500,
            }}
          >
            Ready to build something amazing together?
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: 'rgba(255, 255, 255, 0.72)',
              fontSize: { xs: '1rem', md: '1.1rem' },
              lineHeight: 1.65,
            }}
          >
            Drop me a line at{' '}
            <Typography
              component="a"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=rizkynugraha999@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                color: '#ffffff',
                textDecoration: 'none',
                fontWeight: 600,
                borderBottom: '1px solid rgba(255, 255, 255, 0.35)',
                pb: '2px',
                transition: 'border-color 0.2s ease',
                '&:hover': {
                  opacity: 1,
                  borderBottomColor: '#ffffff',
                },
              }}
            >
              rizkynugraha999@gmail.com
            </Typography>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
          {socialLinks.map((item) => (
            <Typography
              key={item.label}
              component="a"
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: 'rgba(255, 255, 255, 0.82)',
                textDecoration: 'none',
                fontSize: '0.94rem',
                fontWeight: 500,
                px: 3,
                py: 1.4,
                border: '1px solid rgba(255, 255, 255, 0.14)',
                borderRadius: '10px',
                bgcolor: 'rgba(255, 255, 255, 0.03)',
                transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
                '&:hover': {
                  opacity: 1,
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.28)',
                  bgcolor: 'rgba(255, 255, 255, 0.08)',
                },
              }}
            >
              {item.label} ↗
            </Typography>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Contact;
