import { use, useEffect, useState } from "react"

export const StarBackground = () => {
    const [stars, setStars] = useState([]);
    const [meteors, setMeteors] = useState([]);
    useEffect(() => {
        createStars();
        createMeteors();

        const handleResize = () => {
            createStars();
        }
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
        
    }, []);

    const createStars = () => {
        const numberOfStars = Math.floor(window.innerWidth * window.innerHeight / 10000);
        const starsArray = [];
        for(let i = 0; i < numberOfStars; i++) {
            starsArray.push({
                id: i,
                size: Math.random() * 3 + 1,
                x: Math.random() * 100,
                y: Math.random() * 100,
                opacity: Math.random() * 0.5 + 0.5,
                animationDuration: Math.random() * 4 + 2  
            });
        }

        setStars(starsArray);
    }

    const createMeteors = () => {
        const numberOfMeteors = 4;
        const meteorsArray = [];
        for(let i = 0; i < numberOfMeteors; i++) {
            meteorsArray.push({
                id: i,
                size: Math.random() * 2 + 1,
                x: Math.random() * 100,
                y: Math.random() * 20,
                delay: Math.random() * 15,
                animationDuration: Math.random() * 3 + 3   
            });
        }

        setMeteors(meteorsArray);
    }


  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-non ">
        {stars.map((star) => (
            <div 
                key={star.id}
                className="star animate-pulse-sbtle "
                style={{
                    width: `${star.size}px`,
                    height: `${star.size}px`,
                    top: `${star.y}%`,
                    left: `${star.x}%`,
                    opacity: star.opacity,
                    animationDuration: `${star.animationDuration}s`
                }}
            />
        ))}

        {meteors.map((meteor) => (
            <div 
                key={meteor.id}
                className="meteor animate-meteor"
                style={{
                    width: `${meteor.size * 50 }px`,
                    height: `${meteor.size  }px`,
                    top: `${meteor.y}%`,
                    left: `${meteor.x}%`,
                    animationDelay: meteor.delay,
                    animationDuration: `${meteor.animationDuration}s`
                }}
            />
        ))} 
    </div>
    )
}  
