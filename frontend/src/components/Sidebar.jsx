import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBoxOpen,
  FaFileInvoice,
  FaFileAlt,
  FaTruck,
  FaList,
  FaArrowDown,
  FaTags,
  FaExclamationTriangle,
  FaArrowUp,
} from "react-icons/fa";

const Sidebar = ({ isOpen, isMobile, toggleSidebar }) => {
  const HEADER_HEIGHT = "65px";

  const styles = {
    sidebar: {
      width: isMobile ? (isOpen ? "260px" : "0") : (isOpen ? "230px" : "60px"),
      height: isMobile ? "100vh" : `calc(100vh - ${HEADER_HEIGHT})`,
      background: "linear-gradient(180deg, #111827, #0f172a)",
      color: "#fff",
      padding: isOpen ? "20px 8px" : "20px 0",
      position: "fixed",
      top: isMobile ? 0 : HEADER_HEIGHT,
      left: isMobile ? (isOpen ? "0" : "-260px") : "0",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      overflowY: "auto",
      overflowX: "hidden",
      display: "flex",
      flexDirection: "column",
      boxShadow: isOpen ? "4px 0 20px rgba(0,0,0,0.5)" : "none",
      zIndex: 2500,
    },

    logoSection: {
      marginBottom: "20px",
      padding: "10px",
      fontSize: "18px",
      fontWeight: "700",
      letterSpacing: "1px",
      textAlign: "center",
      display: isMobile || isOpen ? "block" : "none",
      color: "#4da6ff",
      borderBottom: "1px solid rgba(255,255,255,0.05)",
    },

    navContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },

    link: {
      display: "flex",
      alignItems: "center",
      justifyContent: (isOpen || isMobile) ? "flex-start" : "center",
      gap: "12px",
      padding: "12px 16px",
      color: "#9ca3af",
      textDecoration: "none",
      borderRadius: "8px",
      transition: "all 0.2s ease",
      fontSize: "14px",
      margin: "0 4px",
    },

    activeLink: {
      background: "rgba(77, 166, 255, 0.12)",
      color: "#fff",
      fontWeight: "600",
    },

    icon: {
      fontSize: "18px",
      minWidth: "20px",
    },

    text: {
      display: (isOpen || isMobile) ? "inline" : "none",
      opacity: (isOpen || isMobile) ? 1 : 0,
      transition: "opacity 0.2s",
    },
  };

  const getLinkStyle = ({ isActive }) =>
    isActive
      ? { ...styles.link, ...styles.activeLink }
      : styles.link;

  const handleLinkClick = () => {
    if (isMobile) {
      toggleSidebar();
    }
  };

  return (
    <div style={styles.sidebar}>
      {(isMobile || isOpen) && (
        <div style={styles.logoSection}>
          AVVA INVENTORY
        </div>
      )}

      <div style={styles.navContainer}>
        <NavLink to="/dashboard" style={getLinkStyle} onClick={handleLinkClick}>
          <FaTachometerAlt style={styles.icon} />
          <span style={styles.text}>Dashboard</span>
        </NavLink>

        <NavLink to="/product" style={getLinkStyle} onClick={handleLinkClick}>
          <FaBoxOpen style={styles.icon} />
          <span style={styles.text}>Products</span>
        </NavLink>

        <NavLink to="/bill" style={getLinkStyle} onClick={handleLinkClick}>
          <FaFileInvoice style={styles.icon} />
          <span style={styles.text}>Create Bill</span>
        </NavLink>

        <NavLink to="/billreport" style={getLinkStyle} onClick={handleLinkClick}>
          <FaFileAlt style={styles.icon} />
          <span style={styles.text}>Bill Reports</span>
        </NavLink>

        <NavLink to="/supplier" style={getLinkStyle} onClick={handleLinkClick}>
          <FaTruck style={styles.icon} />
          <span style={styles.text}>Suppliers</span>
        </NavLink>

        <NavLink to="/supplierList" style={getLinkStyle} onClick={handleLinkClick}>
          <FaList style={styles.icon} />
          <span style={styles.text}>Suppliers List</span>
        </NavLink>

        <NavLink to="/itemlist" style={getLinkStyle} onClick={handleLinkClick}>
          <FaArrowDown style={styles.icon} />
          <span style={styles.text}>Stock In</span>
        </NavLink>

        <NavLink to="/type" style={getLinkStyle} onClick={handleLinkClick}>
          <FaTags style={styles.icon} />
          <span style={styles.text}>Categories</span>
        </NavLink>

        <NavLink to="/lowstock" style={getLinkStyle} onClick={handleLinkClick}>
          <FaExclamationTriangle style={styles.icon} />
          <span style={styles.text}>Low Stock Alert</span>
        </NavLink>

        <NavLink to="/stockout" style={getLinkStyle} onClick={handleLinkClick}>
          <FaArrowUp style={styles.icon} />
          <span style={styles.text}>Stock Out</span>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;