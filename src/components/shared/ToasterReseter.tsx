import { toaster } from "../ui/toaster";
import { useEffect } from "react";
import { useLocation } from "react-router-dom"

const ToasterReseter = () => {
    const loc = useLocation().pathname;
    useEffect(() => {
        toaster.dismiss();
    }, [loc])
    return null;
}

export default ToasterReseter;