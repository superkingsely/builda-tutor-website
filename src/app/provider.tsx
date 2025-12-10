"use client";

import { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "@/Services/Redux/State/store";

// Components
import HeaderComponent from "@/components/HeaderI";
import FooterComponent from "@/components/Footer";

export default function ProvidersI({ children }: { children: ReactNode }) {
  // console.log(children);
  
  return (
    <Provider store={store}>
        <HeaderComponent />
        {children}
        
        <FooterComponent />
    </Provider>
  )
}