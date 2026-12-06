import React from "react";
import { Row, Col } from "e-ui-react";
import { NFCard, StoryCardShell } from "@Templates/NewsFeedModule/SCardTemplate1/commons.js";

const Articles05 = ({ data, onViewAll }) => {
  const [lead, ...rest] = data?.news?.slice(0, 5) || [];

  return (
    <StoryCardShell data={data} onViewAll={onViewAll}>
      {/* Top Featured Article 01 */}
      {lead && <NFCard index="01" data={lead} variant="featured" />}

      {/* Bottom 2x2 Grid: Articles 02 to 05 */}
      {rest.length > 0 && (
        <>
          <hr />
          <Row>
            {[0, 1].map((colIndex) => (
              <Col md={6} key={colIndex}>
                {rest.slice(colIndex * 2, colIndex * 2 + 2).map((d, i) => {
                  const index = colIndex * 2 + i + 2;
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
        </>
      )}
    </StoryCardShell>
  );
};

export default Articles05;