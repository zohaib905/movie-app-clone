import "./globals.css";

import Navbar from "@/components/layout/Navbar";

import ReduxProvider from "@/components/providers/ReduxProvider";



export const metadata = {

title:"Movie App",

description:"Movie application built with Next.js"

};



export default function RootLayout({children}){


return (

<html lang="en">

<body>


<ReduxProvider>


<Navbar />


{children}


</ReduxProvider>



</body>

</html>

)


}