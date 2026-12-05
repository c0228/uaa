
import React, { useState, useEffect } from "react";
import { Button, Icon } from "e-ui-react";

const ScrollToTop = () => {

    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {

        const handleScroll = () => {
            const scrollPosition =
                window.scrollY ||
                document.documentElement.scrollTop ||
                document.body.scrollTop;

            setIsVisible(scrollPosition > 300);
        };

        window.addEventListener("scroll", handleScroll, true);
        document.addEventListener("scroll", handleScroll, true);

        handleScroll();

        return () => {
            window.removeEventListener("scroll", handleScroll, true);
            document.removeEventListener("scroll", handleScroll, true);
        };

    }, []);

    const handleScrollToTop = () => {

        document.documentElement.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });

        document.body.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
    };

    return (
        <>
                <div style={{
                    position: "fixed",
                    bottom: "20px",
                    right: "20px",
                    zIndex: 99999
                }}>
                    <Button
                        type="dark"
                        size={11}
                        onClick={handleScrollToTop}
                    >
                        <Icon
                            type="FontAwesome"
                            name="fa-angle-double-up"
                            size={16}
                        />
                    </Button>
                </div>
        </>
    );
};

export default ScrollToTop;
