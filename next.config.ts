module.exports = {
  eslint: {
    ignoreDuringBuilds: true, // ✅ disables lint errors during build
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dn7uvrxer/image/**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "new-projects-media.propertyfinder.com",
        port: "",
        pathname: "/project/**", 
      },
      {
        protocol: "http",
        hostname: "homeviewdubai.com",
        port: "",
        pathname: "/blogs/wp-content/**", 
      },
      {
        protocol: "https",
        hostname: "homeviewdubai.com",
        port: "",
        pathname: "/blogs/wp-content/**", 
      },
      {
        protocol: "http",
        hostname: "www.homeviewdubai.com",
        port: "",
        pathname: "/blogs/wp-content/**", 
      },
      {
        protocol: "https",
        hostname: "www.homeviewdubai.com",
        port: "",
        pathname: "/blogs/wp-content/**", 
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dtgibm3jv/**", 
      },
      {
        protocol: "http",
        hostname: "res.cloudinary.com",
        port: "",
        pathname: "/dtgibm3jv/**", 
      },
    ],
  },
};

