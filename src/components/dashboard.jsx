import { Outlet } from "react-router-dom";
import SideMenu from "./sidemenu";
import { useState } from "react";
export default function Dashboard(){
    return(
          <div>
            <SideMenu />
            <Outlet />
          </div>
    )
}