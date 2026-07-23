"use client";

import { motion } from "framer-motion";



export default function HeroProgress({

    progress

}) {



    return (


        <div

            className="
            absolute
            bottom-6
            left-1/2
            -translate-x-1/2
            z-30
            w-64
            md:w-96
            h-1.5
            bg-white/20
            rounded-full
            overflow-hidden
            backdrop-blur-md
            "

        >





            <motion.div


                className="
                h-full
                bg-white
                rounded-full
                "



                animate={{

                    width:`${progress}%`

                }}



                transition={{

                    ease:"linear"

                }}



            />





        </div>


    );


}