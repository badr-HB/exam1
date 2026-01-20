"use client"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
    return (
        <div className="">
            <section className="w-full relative mb-[70px]">
                <div className="relative w-full ">
                    <div className="w-7/10 h-184.25 ml-6 p-30  pt-18.75 bg-linear-to-r from-[#D6FCFE00] to-[#D6E6FE] rounded-b-[35px]">
                        <div className="relative w-16 h-16">
                            <Image src={'/Vector (1).png'} fill alt="icon" />
                        </div>
                    </div>
                    <div className="w-full flex py-8 px-35 justify-center items-center gap-10 absolute top-30">
                        <div className="w-5/10">
                            <h1 className="font-semibold text-[64px] text-[#253347]">Body Mass<br className="hidden sm:block" /> Index<br className="block sm:hidden" /> Calculator</h1>
                            <p className="font-normal text-[16px] leading-[150%] text-[#5E6E85]">Better understand your weight in relation to your height using our body mass index (BM) calculator. While BMI is not the sole determinant of a healthy weight, it offers a valuable starting point to evaluate your overall health and well-being.</p>
                        </div>
                        <div className="w-5/10 bg-white flex flex-col gap-6.5 border-white p-7 rounded-2xl">
                            <p className="font-semibold text-[24px]">Enter your details below</p>
                            <form className="flex justify-between">
                                <div>
                                    <input type="checkbox" value={true} id="Metric"/>
                                    <label for="" className="font-semibold text-[16px] leading-[150%]">Metric</label>
                                </div>
                                <div>
                                    <input type="checkbox" value={"5"} id="Imperial" />
                                    <label for="" className="font-semibold text-[16px] leading-[150%]">Imperial</label><br />
                                </div>
                            </form>
                            <div className="flex flex-col gap-6.5">
                                <div className="w-full flex gap-6">
                                    <div className="w-5/10">
                                        <p className="font-normal text-[14px] leading-[150%] text-[#5E6E85]">Height</p>
                                        <div className="w-full border rounded-xl text-[#D8E2E7] py-5 px-6 flex justify-between">
                                            <p className="font-semibold text-[24px] leading-[100%] text-black">0</p>
                                            <p className="font-semibold text-[24px] leading-[100%] text-[#345FF6]">cm</p>
                                        </div>
                                    </div>
                                    <div className="w-5/10">
                                        <p className="font-normal text-[14px] leading-[150%] text-[#5E6E85] ">Weight</p>
                                        <div className="w-full border rounded-xl text-[#D8E2E7] py-5 px-6 flex justify-between">
                                            <p className="font-semibold text-[24px] leading-[100%] text-black">0</p>
                                            <p className="font-semibold text-[24px] leading-[100%] text-[#345FF6]">kg</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="w-full bg-linear-to-r from-[#345FF6] to-[#587DFF] border border-transparent rounded-r-[999px] rounded-l-2xl p-8 flex items-center-safe justify-between gap-32">
                                    <div>
                                        <p className="text-white font-semibold text-[16px] leading-[150%]">Your BMI is...</p>
                                        {/*Results*/}
                                        <p className="text-white font-semibold text-[64px] leading-[150%]">0.0</p>
                                    </div>
                                    <div>
                                        <p className="text-white font-normal text-[14px] leading-[150%]">Your BMI suggests you’re a healthy weight. Your ideal weight is between <span className="font-bold">63.3kgs - 85.2kgs.</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*second section*/}
            <section className="w-full h-133.25 relative flex items-end gap-[130px] px-[140px] mb-[96px]">
                <div className="relative w-5/10 h-full">
                    <div className="relative h-full w-full">
                        <Image src={'/image-removebg-preview(283) 1.png'} fill alt="person" />
                    </div>
                    <div className="absolute bottom-0 -z-10 w-full h-97 bg-[#E7F5FE] rounded-4xl">
                    </div>
                </div>
                <div className="w-5/10 flex flex-col gap-8 pb-10">
                    <h2 className="font-semibold text-[48px]">What your BMI result means</h2>
                    <p className="font-normal text-[16px] text-[#5E6E85]">A BMI range of 18.5 to 24.9 is considered a 'healthy weight.' Maintaining a healthy weight may lower your chances of experiencing health issues later on, such as obesity and type 2 diabetes. Aim for a nutritious diet with reduced fat and sugar content, incorporating ample fruits and vegetables. Additionally, strive for regular physical activity, ideally about 30 minutes daily for five days a week.</p>
                </div>
            </section>
            {/*last section*/}
            <section className="h-100.5 flex items-center mx-6 mb-20.5 px-25 justify-between bg-linear-to-r from-[#D6FCFE00] to-[#D6E6FE] rounded-[35px]">
                <div className="flex flex-col gap-9">
                    <div className="border border-transparent w-16 h-16 rounded-[50%] flex justify-center items-center bg-[#FAB3CF]">
                        <Image src={'/Vector.png'} width={25} height={25} />
                    </div>
                    <p className="font-semibold text-[24px] leading-[100%]">Healthy eating</p>
                    <p className="leading-[150%] text-[16px] font-normal text-[#5E6E85]">Healthy eating promotes weight control, disease prevention, better digestion, immunity, mental clarity, and mood.</p>
                </div>
                <div className="flex flex-col gap-9">
                    <div className="border border-transparent w-16 h-16 rounded-[50%] flex justify-center items-center bg-[#FDDBB4]">
                        <Image src={'/Vector (2).png'} width={25} height={25} />
                    </div>
                    <p className="font-semibold text-[24px] leading-[100%]">Regular exercise</p>
                    <p className="leading-[150%] text-[16px] font-normal text-[#5E6E85]">Exercise improves fitness, aids weight control, elevates mood, and reduces disease risk, fostering wellness and longevity.</p>
                </div>
                <div className="flex flex-col gap-9">
                    <div className="border border-transparent w-16 h-16 rounded-[50%] flex justify-center items-center bg-[#AEEBEB]">
                        <Image src={'/Vector (3).png'} width={25} height={25} />
                    </div>
                    <p className="font-semibold text-[24px] leading-[100%]">Adequate sleep</p>
                    <p className="leading-[150%] text-[16px] font-normal text-[#5E6E85]">Sleep enhances mental clarity, emotional stability, and physical wellness, promoting overall restoration and rejuvenation.</p>
                </div>
            </section>
        </div>
    );
};