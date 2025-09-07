const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto p-4 text-center">
        <p>&copy; {new Date().getFullYear()} TechSite. All Rights Reserved.</p>
        <div className="flex justify-center space-x-4 mt-2">
          <a href="#" className="hover:text-gray-400">Twitter</a>
          <a href="#" className="hover:text-gray-400">LinkedIn</a>
          <a href="#" className="hover:text-gray-400">GitHub</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
