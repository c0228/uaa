
import React, { useState, useEffect } from "react";
import { Button, Icon } from "e-ui-react";
import { getNewsListContext } from "@Pages/Users/NewsFeedPage/NewsList/context.js";

const ScrollToTop = () => {
    const newsListContext = getNewsListContext();
     const CreateArticleHandler = () =>{
        newsListContext?.setContextData([{
            path: "createArticle.modalStatus",
            value: "open",
            mode: "replace"
        }]);
     };
    const handleScrollToTop = () => {
        document.documentElement.scrollTo({ top: 0, left: 0, behavior: "smooth" });
        document.body.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    };
    return (<>
        <div style={{ position: "fixed", bottom: "20px", right: "20px", zIndex: 2 }}>
            <div className="btn-group">
                <Button type="dark" size={11}>
                    <Icon type="FontAwesome" name="fa-search" size={15} />
                </Button>
                <Button type="dark" size={11}>
                    <Icon type="FontAwesome" name="fa-th" size={16} />
                </Button>
                <Button type="dark" size={11} onClick={()=>CreateArticleHandler()}>
                    <Icon type="FontAwesome" name="fa-plus-circle" size={16} />
                </Button>
                <Button type="dark" size={11} onClick={handleScrollToTop}>
                    <Icon type="FontAwesome" name="fa-angle-double-up" size={16} />
                </Button>
            </div>
        </div>
        </>
    );
};

export default ScrollToTop;
