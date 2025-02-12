import React, { useState, useEffect, useRef } from "react";
import "./main.css";
import "react-tabs/style/react-tabs.css";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import Description from "./Description";
import Ingredients from "./Ingredients";
import Feeding from "./Feeding";
import Reviews from "../Review/Reviews";

const Main = ({ product, currentRating, allRatings, reviews, loadRating }) => {
    const [selectedTab, setSelectedTab] = useState(0);
    const panelRefs = useRef([]);
    const hasInteracted = useRef(false);

    useEffect(() => {
        if (hasInteracted.current && panelRefs.current[selectedTab]) {
            const navbarHeight = 210; // Височина на navbar-а

            const element = panelRefs.current[selectedTab];

            // Позиционираме елемента с отместване спрямо navbar-а
            const position = element.offsetTop - navbarHeight;

            window.scrollTo({
                top: position, // Скролирай до правилната позиция, коригирана за navbar
                behavior: "smooth", // Плавно скролиране
            });
        }
    }, [selectedTab]);

    const handleTabSelect = (index) => {
        hasInteracted.current = true;
        setSelectedTab(index);
    };

    return (
        <main className="main">
            <Tabs selectedIndex={selectedTab} onSelect={handleTabSelect}>
                <TabList>
                    <Tab>Product description</Tab>
                    <Tab>Ingredients</Tab>
                    <Tab>Feeding guide</Tab>
                    <Tab>Reviews</Tab>
                </TabList>

                <TabPanel>
                    <Description product={product} panelRefs={panelRefs} />
                </TabPanel>

                <TabPanel>
                    <Ingredients product={product} panelRefs={panelRefs} />
                </TabPanel>

                <TabPanel>
                    <Feeding product={product} panelRefs={panelRefs} />
                </TabPanel>

                <TabPanel>
                    <Reviews
                        product={product}
                        panelRefs={panelRefs}
                        currentRating={currentRating}
                        allRatings={allRatings}
                        reviews={reviews}
                        loadRating={loadRating}
                    />
                </TabPanel>
            </Tabs>
        </main>
    );
};

export default Main;

