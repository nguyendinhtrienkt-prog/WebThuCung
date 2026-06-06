import React from "react";
import { NavLink } from "react-router-dom";
import "../css/Breadcrumb.css";

// Thêm = [] vào tham số links để tránh lỗi khi giá trị là undefined
export default function Breadcrumb({ title, links = [] }) {
  return (
    <div className="common-banner">
      <div className="common-banner-content">
        <h1>{title}</h1>
        <div className="common-breadcrumb">
          {/* Bây giờ .map sẽ luôn hoạt động vì links mặc định là [] */}
          {links.map((link, index) => {
            const isLast = index === links.length - 1;

            return (
              <React.Fragment key={index}>
                {isLast ? (
                  <span className="active">{link.name}</span>
                ) : (
                  <>
                    <NavLink to={link.to}>{link.name}</NavLink>
                    <span> / </span>
                  </>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
      <div className="common-banner-img">
        <img src="/AnhChoMeo.png" alt="PetCare" />
      </div>
    </div>
  );
}