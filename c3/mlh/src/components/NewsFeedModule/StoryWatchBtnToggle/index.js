import React, { useState, useEffect } from "react";
import { Button, Icon } from "e-ui-react";

const StoryWatchBtnToggle = ({ isWatching }) =>{
 const [toggleWatching, setToggleWatching] = useState(isWatching);
 return (<>
 {toggleWatching?(<>
    <Button type="outline-success" onClick={()=>setToggleWatching(!toggleWatching)}>
        <Icon type="FontAwesome" name="fa-check" size={11}  style={{ marginRight:'5px' }} />
        <b>Watching</b>
    </Button>
    </>):(<>
        <Button type="primary" onClick={()=>setToggleWatching(!toggleWatching)}>
            <Icon type="FontAwesome" name="fa-binoculars" size={11}  style={{ marginRight:'5px' }} />
            <b>Watch this Story</b>
        </Button>
    </>)}
 </>);
};

export default StoryWatchBtnToggle;