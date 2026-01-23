/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.natgeofe.com",
        port: "",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "as1.ftcdn.net",
        port: "",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "cdn.britannica.com",
        port: "",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "kids.earth.org",
        port: "",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "i0.wp.com",
        port: "",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;


