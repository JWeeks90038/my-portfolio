/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/projects',
        destination: '/apps',
        permanent: true,
      },
      {
        source: '/footage',
        destination: '/case-studies',
        permanent: true,
      },
      {
        source: '/locations/murrieta-web-developer',
        destination: '/murrieta-web-developer',
        permanent: true,
      },
      {
        source: '/locations/temecula-web-developer',
        destination: '/temecula-web-developer',
        permanent: true,
      },
      {
        source: '/locations/inland-empire-mobile-app-developer',
        destination: '/inland-empire-mobile-app-developer',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;