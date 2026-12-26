import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container } from '@mui/material';

const projects = [
  {
    year: '2025',
    title: 'WhatsApp Sticker Bot',
    description:
      'A bot that converts incoming WhatsApp images into stickers and sends them back to the user.',
    link: 'https://github.com/rizkyngrh23/whatsapp-sticker',
    image: '/whatsapp.avif',
    tags: ['TypeScript', 'WhatsApp API', 'Image Processing'],
  },
  {
    year: '2024',
    title: 'ConvLSTM Climate Prediction',
    description:
      'ConvLSTM for climate prediction using machine learning models to analyze weather patterns and forecast future climate conditions.',
    link: 'https://github.com/rizkyngrh23/ConvLSTM_Climate',
    image: '/Skill%20Score.png',
    tags: ['Python', 'TensorFlow', 'Climate Analysis'],
  },
  {
    year: '2024',
    title: 'Threat Scanner',
    description:
      'A comprehensive Java-based web vulnerability scanner that detects common security vulnerabilities including SQL Injection, XSS, and CSRF.',
    link: 'https://github.com/rizkyngrh23/threat-scanner',
    image: '/Threat.png',
    tags: ['Java', 'Web Security', 'Vulnerability Scanner'],
  },
  {
    year: '2024',
    title: 'Finance Tracker',
    description:
      'A web app that helps users manage income, expenses, and visualize their financial health over time with interactive charts and analytics.',
    link: 'https://github.com/rizkyngrh23/finance_tracker',
    image: '/finance.png',
    tags: ['TypeScript', 'Charts', 'Web App'],
  },
  {
    year: '2024',
    title: 'Shopee Flash Sale Bot',
    description:
      'Bot that automates the process of purchasing items during Shopee flash sales using Puppeteer with 2 stars and 1 fork.',
    link: 'https://github.com/rizkyngrh23/shopee-flashsale-bot',
    image:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&crop=entropy',
    tags: ['JavaScript', 'Puppeteer', 'Automation'],
  },
  {
    year: '2024',
    title: 'DeployMate',
    description:
      'A zero-config CI/CD tool to automatically deploy Node.js apps to Vercel, Netlify, or DigitalOcean with a single command.',
    link: 'https://github.com/rizkyngrh23/DeployMate',
    image:
      'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&h=600&fit=crop&crop=entropy',
    tags: ['JavaScript', 'DevOps', 'CI/CD'],
  },
  {
    year: '2024',
    title: 'Web GIS Application',
    description:
      'A React-based web GIS application featuring interactive map layers, user authentication, and customizable basemaps with GeoJSON support.',
    link: 'https://github.com/rizkyngrh23/web-gis',
    image:
      'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=600&fit=crop&crop=entropy',
    tags: ['JavaScript', 'GIS', 'React', 'GeoJSON'],
  },
  {
    year: '2024',
    title: 'Teralink Generator',
    description:
      'Terabox direct download link generator with 2 stars and 2 forks. Simplifies file sharing and downloading from Terabox.',
    link: 'https://github.com/rizkyngrh23/teralink-generator',
    image: '/teralink.png',
    tags: ['JavaScript', 'Link Generator', 'Utility'],
  },
];

const Projects: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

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

  useEffect(() => {
    let animationFrameId: number;
    let lastTime = performance.now();

    const autoScroll = (currentTime: number) => {
      if (sliderRef.current && !isPausedRef.current) {
        const deltaTime = currentTime - lastTime;
        if (deltaTime > 16) {
          sliderRef.current.scrollLeft += 0.55;
          const targetElement = sliderRef.current.children[projects.length] as HTMLElement;
          if (targetElement && sliderRef.current.scrollLeft >= targetElement.offsetLeft) {
            sliderRef.current.scrollLeft -= targetElement.offsetLeft;
          }
          lastTime = currentTime;
        }
      } else {
        lastTime = currentTime;
      }
      animationFrameId = requestAnimationFrame(autoScroll);
    };

    animationFrameId = requestAnimationFrame(autoScroll);

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <Box
      component="section"
      id="another-projects"
      ref={sectionRef}
      sx={{
        pt: { xs: 4, md: 6 },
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
            mb: { xs: 6, md: 8 },
            fontWeight: 700,
            fontSize: { xs: '2.2rem', md: '3rem' },
            color: '#ffffff',
            letterSpacing: '-0.025em',
          }}
        >
          Another Projects
        </Typography>

        <Box
          ref={sliderRef}
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onFocus={() => {
            isPausedRef.current = true;
          }}
          onBlur={() => {
            isPausedRef.current = false;
          }}
          sx={{
            display: 'flex',
            overflowX: 'auto',
            gap: { xs: 3, md: 4 },
            pb: 3,
            mb: { xs: 5, md: 6 },
            scrollSnapType: 'none',
            scrollBehavior: 'auto',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {[...projects, ...projects].map((project, index) => (
            <Box
              key={index}
              sx={{
                flex: { xs: '0 0 82%', sm: '0 0 56%', md: '0 0 42%', lg: '0 0 36%' },
              }}
            >
              <Box
                component="a"
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  textDecoration: 'none',
                  color: 'inherit',
                  borderRadius: '14px',
                  overflow: 'hidden',
                  bgcolor: 'rgba(255, 255, 255, 0.025)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  transition: 'border-color 0.25s ease, background-color 0.25s ease',
                  '&:hover': {
                    opacity: 1,
                    bgcolor: 'rgba(255, 255, 255, 0.045)',
                    borderColor: 'rgba(255, 255, 255, 0.22)',
                  },
                }}
              >
                <Box
                  component="img"
                  src={project.image}
                  alt={project.title}
                  sx={{
                    width: '100%',
                    height: { xs: 175, md: 190 },
                    objectFit: 'cover',
                    display: 'block',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.06)',
                  }}
                />

                <Box sx={{ p: { xs: 2.5, md: 3 }, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'baseline',
                      gap: 1.5,
                      mb: 1.25,
                    }}
                  >
                    <Typography
                      variant="h3"
                      sx={{
                        fontSize: '1.15rem',
                        fontWeight: 600,
                        color: '#ffffff',
                        letterSpacing: '-0.015em',
                      }}
                    >
                      {project.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: 'rgba(255, 255, 255, 0.46)',
                        fontSize: '0.8rem',
                        fontWeight: 500,
                        fontVariantNumeric: 'tabular-nums',
                        flexShrink: 0,
                      }}
                    >
                      {project.year}
                    </Typography>
                  </Box>

                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.72)',
                      lineHeight: 1.6,
                      fontSize: '0.94rem',
                      mb: 2.5,
                      flexGrow: 1,
                    }}
                  >
                    {project.description}
                  </Typography>

                  <Typography
                    sx={{
                      color: 'rgba(255, 255, 255, 0.45)',
                      fontSize: '0.8rem',
                    }}
                  >
                    {project.tags.join(' · ')}
                  </Typography>
                </Box>
              </Box>
            </Box>
          ))}
        </Box>

        <Box sx={{ textAlign: 'left' }}>
          <Box
            component="a"
            href="https://github.com/rizkyngrh23?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              textDecoration: 'none',
              bgcolor: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              color: 'rgba(255, 255, 255, 0.9)',
              px: 3.5,
              py: 1.4,
              borderRadius: '10px',
              fontSize: '0.92rem',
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
            View all projects ↗
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Projects;
