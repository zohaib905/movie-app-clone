"use client";

import { useEffect, useRef } from "react";

import { motion } from "framer-motion";

import { X } from "lucide-react";



export default function TrailerModal({

    videoId,

    onClose

}) {



    const modalRef = useRef();





    // ESC key close

    useEffect(()=>{


        function handleKey(e){


            if(e.key === "Escape"){


                onClose();


            }


        }



        window.addEventListener(

            "keydown",

            handleKey

        );



        return ()=>{


            window.removeEventListener(

                "keydown",

                handleKey

            );


        };


    },[onClose]);









    // Outside click close

    function handleOutsideClick(e){


        if(e.target === modalRef.current){


            onClose();


        }


    }







    return (


        <motion.div


            ref={modalRef}


            onClick={handleOutsideClick}


            initial={{

                opacity:0

            }}


            animate={{

                opacity:1

            }}


            exit={{

                opacity:0

            }}



            className="
            fixed
            inset-0
            z-50
            flex
            items-center
            justify-center
            bg-black/80
            backdrop-blur-xl
            px-5
            "

        >







            <motion.div


                initial={{

                    scale:0.7,

                    y:50

                }}


                animate={{

                    scale:1,

                    y:0

                }}



                transition={{

                    duration:0.4

                }}



                className="
                relative
                w-full
                max-w-5xl
                aspect-video
                bg-black
                rounded-2xl
                overflow-hidden
                shadow-2xl
                "

            >








                {/* Close Button */}


                <button


                    onClick={onClose}


                    className="
                    absolute
                    right-4
                    top-4
                    z-10
                    bg-black/70
                    text-white
                    p-3
                    rounded-full
                    hover:scale-110
                    transition
                    "

                >

                    <X size={25}/>


                </button>









                {/* Youtube Trailer */}



                <iframe


                    className="
                    w-full
                    h-full
                    "

                    src={

                    `https://www.youtube.com/embed/${videoId}?autoplay=1`

                    }


                    title="Movie Trailer"


                    allow="autoplay; encrypted-media"


                    allowFullScreen


                />






            </motion.div>





        </motion.div>


    );


}