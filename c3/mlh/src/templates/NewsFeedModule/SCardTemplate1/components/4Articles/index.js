import React from "react";
import { Row, Col } from "e-ui-react";
import { NFCard, StoryCardShell } from "@Templates/NewsFeedModule/SCardTemplate1/commons.js";

const Articles04 = ({ data, onViewAll }) => {
  const articles = data?.news?.slice(0, 4) || [];

  return (
    <StoryCardShell data={data} onViewAll={onViewAll}>
      <Row>
        {[0, 1].map((colIndex) => (
          <Col md={6} key={colIndex}>
            {articles.slice(colIndex * 2, colIndex * 2 + 2).map((d, i) => {
              const index = colIndex * 2 + i + 1;
              return (
                <React.Fragment key={d.id || index}>
                  {i > 0 && <hr />}
                  <NFCard
                    index={String(index).padStart(2, "0")}
                    data={d}
                    variant="compact"
                  />
                </React.Fragment>
              );
            })}
          </Col>
        ))}
      </Row>
    </StoryCardShell>
  );
};

export default Articles04;