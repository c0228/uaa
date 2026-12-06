import React from "react";
import { NFCard, StoryCardShell } from "@Templates/NewsFeedModule/SCardTemplate1/commons.js";

const Articles02 = ({ data, onViewAll }) => {
  const articles = data?.news?.slice(0, 2) || [];

  return (
    <StoryCardShell data={data} onViewAll={onViewAll}>
      {articles.map((item, i) => (
        <React.Fragment key={item.id || i}>
          {i > 0 && <hr />}
          <NFCard
            index={String(i + 1).padStart(2, "0")}
            data={item}
            variant="featured"
          />
        </React.Fragment>
      ))}
    </StoryCardShell>
  );
};

export default Articles02;