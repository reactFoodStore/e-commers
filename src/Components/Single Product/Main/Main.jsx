import React, { useState, useEffect, useRef } from "react";
import "./main.css";
import "react-tabs/style/react-tabs.css";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

const Main = ({ product }) => {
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
                    <div ref={(el) => (panelRefs.current[0] = el)}>
                        {product.description.map((item, i) => (
                            <p key={i} className="product-description">{item}</p>
                        ))}
                        <h4>{product.name}</h4>
                        <ul className="product-description-list">
                            {product.descriptionList.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                </TabPanel>

                <TabPanel>
                    <div ref={(el) => (panelRefs.current[1] = el)}>
                        {product.ingredients
                            ? product.ingredients.map((item, i) => (
                                <section key={i}>
                                    <h4>{Object.keys(item)[0]}:</h4>
                                    <p>{Object.values(item)[0]}</p>
                                    <h4>{Object.keys(item)[1]} per kg:</h4>
                                    <p>{Object.values(item)[1]}</p>
                                </section>
                            ))
                            : null}

                        {product.constituents ? (
                            <table>
                                <tbody>
                                    {product.constituents.map((item, i) => (
                                        <tr key={i}>
                                            <td>{item[0]}</td>
                                            <td>{item[1]}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : null}
                    </div>
                </TabPanel>

                <TabPanel>
                    <div ref={(el) => (panelRefs.current[2] = el)}>
                        <h3>Feeding recommendation:</h3><hr className="hr"/>
                        <p>{product.feedingTitle}</p>
                        {product.feeding ? (
                            <table>
                                <thead>
                                    <tr>
                                        <th>Dog's weight</th>
                                        <th>Serving in g/day</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {product.feeding.map((item, i) => (
                                        <tr key={i}>
                                            <td>{item[0]}</td>
                                            <td>{item[1]}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )
                            :
                            null
                        }
                    </div>
                </TabPanel>

                <TabPanel>
                    <div ref={(el) => (panelRefs.current[3] = el)}>
                        <h2>Reviews</h2>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Itaque, repellat? Ad suscipit ea modi odio reiciendis expedita eius explicabo illum officia dicta velit iusto, possimus deleniti qui commodi, quisquam in..</p>
                    </div>
                </TabPanel>
            </Tabs>
        </main>
    );
};

export default Main;

