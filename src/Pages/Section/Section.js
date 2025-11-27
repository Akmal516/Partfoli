import "../../Stayle/Section.css";
import React from "react";
import userlogo from "../../Assets/user-avatarca.svg";
function Section() {
    return (
        <div className="section">
            <div className="section-about">
                <h2><span>I design products</span> <br/>that delight and inspire people.</h2>
                <p>Hi! I’m Jake, a product designer based in Berlin. I create user-friendly interfaces for fast-growing startups.</p>
                <div className="stn-btns">
                    <button>Book a call</button>
                    <button>Download CV <i className="fas fa-arrow-right"></i></button>
                </div>
            </div>

            <div className="section-img">
<img src={userlogo}/>
            </div>
        </div>
    );
}

export default Section;