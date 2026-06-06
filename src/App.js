import React from "react";
import "./index.css";
import Data from "./data";
import Nav from "./Nav.js";
import Main from "./Main.js";
import Section from "./Section.js";

export default function App() {
    const sectionData=Data.map(elem=>{

        return(
            <Section
                image={elem.coverImg}
                title={elem.title}
                description={elem.description}
                cost={elem.price}
                rating={elem.stats.ratings}
                count={elem.stats.reviewCounts}
                avail={elem.openSpots}
                country={elem.location}
                tickets={elem.openSpots} />
        )
    }
    )

    return(
        <div className="container">
            <Nav />
            <Main />
            <div className="sect-div">
                {sectionData}
            </div>
            
        </div>
    )
}