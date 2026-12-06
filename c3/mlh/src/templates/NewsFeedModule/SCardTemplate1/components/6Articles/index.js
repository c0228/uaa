import React from "react";
import { Row, Col, Button, Icon } from "e-ui-react";
import { NFCard, StoryColumn, ViewAllButton, StoryCardShell } from "@Templates/NewsFeedModule/SCardTemplate1/commons.js";

const Articles06 = ({ data, viewBtn }) =>{
  const articles = data?.news?.slice(0, 6) || [];
  return (
    <StoryCardShell data={data} viewBtn={viewBtn}>
      <Row>
        {[0, 1].map((colIndex) => (
          <Col md={6} key={colIndex}>
            {articles.slice(colIndex * 3, colIndex * 3 + 3).map((d, i) => {
              const index = colIndex * 3 + i + 1;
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
    </StoryCardShell>);
};

export default Articles06;