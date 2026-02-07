import React, { useEffect, useState } from "react";

const OnlineStatus = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const goOnline = () => setIsOnline(true);
        const goOffline = () => setIsOnline(false);

        window.addEventListener("online", goOnline);
        window.addEventListener("offline", goOffline);

        return () => {
            window.removeEventListener("online", goOnline);
            window.removeEventListener("offline", goOffline);
        }
    }, []);

    return (
        <>
            <div className={`p-4 border border-gray-600 ${isOnline? "bg-green-200 text-green-900" : "bg-red-200 text-red-900"}`}>
                <h1>Status: {isOnline? "online" : "offline"}</h1>
            </div>
        </>
    )
}

export default OnlineStatus;