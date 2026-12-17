import React from 'react'
import HeaderApp from './components/HeaderApp'
import NavbarApp from './components/NavbarApp'
import BannerApp from './components/BannerApp'
import ContentApp from './components/ContentApp'
import FooterApp from './components/FooterApp'
export default function LayoutApp() {
  return (
    <>
     <HeaderApp />
     <NavbarApp />
     <BannerApp />
     <ContentApp />
     <FooterApp />
    </>
  )
}
