
import React from 'react';
import { FiCode, FiPalette, FiMonitor, FiAward, FiStar } from 'react-icons/fi';

const AboutSkills = () => {
  const skills = [
    { name: 'React', level: 95 },
    { name: 'TypeScript', level: 85 },
    { name: 'Tailwind CSS', level: 90 },
    { name: 'Node.js', level: 75 },
    { name: 'Figma', level: 88 },
    { name: 'Next.js', level: 82 }
  ];

  const repairs = [
    'Desktops', 'Laptops', 'Tablets', 'Smartphones', 'Printers', 'Monitors', 'Screens', 'Motherboards', 'Power Supplies', 'Whole Systems', 'Bios Updates', 'Data Recovery', 'Virus Removal', 'Hardware Upgrades', 'Parts Replacement'  
  ];

  const networkings = [
    'Windows Server', 'Active Directory', 'Group Policy Objects (GPO)', 'Domain Name System (DNS)', 'Dynamic Host Configuration Protocol (DHCP)', 'Virtual Private Networks (VPNs)', 'Firewall Configuration', 'Router and Switch Configuration', 'Routing protocols (BGP, OSPF), TCP/IP', 'Open Systems Interconnection (OSI) model', 'Network Troubleshooting', 'IP Addressing and Subnetting', 'LAN/WAN Technologies', 'Network Monitoring Tools'
  ];

  const programmings = [
    'JavaScript', 'HTML5', 'CSS3', 'React', 'Redux', 'GraphQL', 
    'Webpack', 'Jest', 'Git', 'Docker', 'Node.js', 'Express.js', 'MongoDB', 'SQL', 'TypeScript'
  ];

  const stats = [
    { icon: FiCode, value: '+++++', label: 'Completed repairs' },
    { icon: FiStar, value: '+++++', label: 'Happier Friends' },
    { icon: FiMonitor, value: '12+', label: 'Years of Experience' },
    { icon: FiAward, value: '+++++', label: 'Gained Experience' }
  ];

  return (
    <section id="about" className="py-20 bg-dark-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent-cyan font-medium mb-2 tracking-wider uppercase text-sm">
            Get to know me
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="glass p-6 rounded-2xl text-center hover:scale-105 transition-transform duration-300 cursor-pointer">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-accent-purple to-accent-cyan rounded-full flex items-center justify-center">
                <stat.icon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold text-gradient">{stat.value}</h3>
              <p className="text-gray-400 mt-2">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Skills Section */}
        <div className="grid md:grid-cols-2 gap-12">

          {/* What I repair */}
          <div className="glass p-8 rounded-2xl lg:col-span-12 md:col-span-12">
            <h3 className="text-2xl font-bold text-white mb-6">What I repair</h3>
            
            <div className="flex flex-wrap gap-3">
              {repairs.map((repair, index) => (
                <span 
                  key={index} 
                  className="skill-badge px-4 py-2 glass rounded-full text-gray-300 hover:text-white cursor-pointer"
                >
                  {repair}
                </span>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-accent-purple/10 rounded-xl border border-accent-purple/20">
              <h3 className="text-2xl font-bold text-accent-purple mb-2">Keeping pace with the latest hardware/software</h3>
              <p className="text-gray-400">
                Problem solver skilled at building, maintaining, and repairing computer systems.  Replaced faulty motherboards, RAM modules, and power supplies while executing hardware upgrades that boosted overall system performance by more than enough. I stay updated with the latest tech trends and continuously enhance my skills to provide top-notch repair services. Diagnosed and eliminated malware/virus infections, recovered corrupted data, and optimized operating systems across Windows and other platforms (mobile devices, tablets, and laptops).
              </p>
            </div>
          </div>
          

          {/* My Networking Knowledge */}
          <div className="glass p-8 rounded-2xl lg:col-span-12 md:col-span-12">
            <h3 className="text-2xl font-bold text-white mb-6">My Networking Knowledge</h3>
            
            <div className="flex flex-wrap gap-3">
              {networkings.map((networking, index) => (
                <span 
                  key={index} 
                  className="skill-badge px-4 py-2 glass rounded-full text-gray-300 hover:text-white cursor-pointer"
                >
                  {networking}
                </span>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-accent-purple/10 rounded-xl border border-accent-purple/20">
              <h3 className="text-2xl font-bold text-accent-purple mb-2">Keeping pace with the newest technologies</h3>
              <p className="text-gray-400">
                I have a strong understanding of networking protocols, including TCP/IP, DNS, DHCP, and VPNs, enabling me to troubleshoot and configure network connections effectively. I am proficient in configuring routers, switches, and firewalls to ensure secure and reliable network connectivity. Windows Server administration, Active Directory management, and Group Policy implementation are areas where I work, managing user accounts, permissions, and network resources efficiently. I also have good knowledge of network protocols, routing, and switching concepts and the OSI model, knowing how data flows through networks.</p>
            </div>
          </div>

          {/* My Programming Knowledge */}
          <div className="glass p-8 rounded-2xl lg:col-span-12 md:col-span-12">
            <h3 className="text-2xl font-bold text-white mb-6">My Programming Knowledge</h3>
            
            <div className="flex flex-wrap gap-3">
              {programmings.map((programming, index) => (
                <span 
                  key={index} 
                  className="skill-badge px-4 py-2 glass rounded-full text-gray-300 hover:text-white cursor-pointer"
                >
                  {programming}
                </span>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 p-6 bg-accent-purple/10 rounded-xl border border-accent-purple/20">
              <h3 className="text-2xl font-bold text-accent-purple mb-2">Keeping pace with the latest programming/AInews</h3>
              <p className="text-gray-400">
                I'm constantly exploring new technologies and methodologies to stay at the 
                forefront of web development. Front-end developer focused on clean code and intuitive UX. I transform complex designs and requirements into fast, accessible, and user-centric web applications. I use React and TypeScript to build structured, type-safe components that make applications easier to scale and maintain. I style interfaces using Tailwind CSS and modern CSS, focusing on responsive layouts that look great on any screen size. I connect user interfaces to data by integrating RESTful APIs and GraphQL, ensuring data flows smoothly between the frontend and backend. Currently diving into AI/ML integration in web apps.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSkills;
