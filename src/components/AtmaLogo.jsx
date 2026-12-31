import { SteeringWheel, X } from 'lucide-react';

export default function AtmaLogo(){
    return(
        <>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0F172A] bg-[#FACC15] text-[#0F172A] transition-transform duration-200 group-hover:rotate-12 group-active:scale-95">
                <SteeringWheel className="h-5 w-5" strokeWidth={2.4} />
            </span>
        </>
    )
}