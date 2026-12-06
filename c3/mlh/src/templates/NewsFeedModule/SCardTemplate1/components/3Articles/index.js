import React from "react";
import { Row, Col } from "e-ui-react";
import { NFCard, StoryCardShell } from "@Templates/NewsFeedModule/SCardTemplate1/commons.js";

const Articles03 = ({ data, onViewAll }) => {
  const [lead, ...rest] = data?.news?.slice(0, 3) || [];

  return (
    <StoryCardShell data={data} onViewAll={onViewAll}>
      {/* Lead Article 01 */}
      {lead && <NFCard index="01" data={lead} variant="featured" />}

      {/* Bottom Row: Articles 02 & 03 */}
      {rest.length > 0 && (
        <>
          <hr />
          <Row>
            {rest.map((item, i) => (
              <Col
                md={6}
                key={item.id || i}
                style={
                  i === 0
                    ? { borderRight: "1px solid #cde4f7" }
                    : undefined
                }
              >
                <NFCard
                  index={String(i + 2).padStart(2, "0")}
                  data={item}
                  variant="compact"
                />
              </Col>
            ))}
          </Row>
        </>
      )}
    </StoryCardShell>
  );
};

export default Articles03;