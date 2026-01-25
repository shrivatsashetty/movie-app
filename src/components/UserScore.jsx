const UserScore = ({ userScore }) => {
    return (
        /* Circular Progress (Simplified SVG) */
        <div className="flex items-center gap-2 transition-transform hover:scale-105 cursor-pointer">
            <div className="relative h-16 w-16">
                <svg className="h-full w-full" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="16" fill="#081c22" />
                    <circle
                        cx="18"
                        cy="18"
                        r="16"
                        fill="none"
                        stroke="#21d07a"
                        strokeWidth="2"
                        strokeDasharray={`${Math.floor(userScore)}, 100`}
                        className="-rotate-90 origin-center"
                    />
                </svg>
                
                <span className="absolute inset-0 flex items-center justify-center text-lg font-bold">
                    {Math.floor(userScore)}
                    <span className="text-[8px]">%</span>
                </span>
            </div>

            <span className="w-10 text-xs font-bold leading-tight">
                User Score
            </span>
        </div>
    );
};

export default UserScore;
