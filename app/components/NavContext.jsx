"use client";
import { createContext, useContext } from "react";

export const NavContext = createContext({ go: () => {} });
export const useNav = () => useContext(NavContext);
