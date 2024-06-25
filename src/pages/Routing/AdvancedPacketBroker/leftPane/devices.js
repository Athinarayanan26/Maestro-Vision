import React, { useState } from 'react';
import classnames from "classnames";
import { Accordion, AccordionItem, Button, Card, CardBody, Col, Collapse, Container, Row } from 'reactstrap';
import { Link } from 'react-router-dom';
import { Grid } from '@mui/material';
const UiAccordions = () => {
    const [nestingCol1, setnestingCol1] = useState(true);
    const t_nestingCol1 = () => {
        setnestingCol1(!nestingCol1);
    };
    const [anestingCol1, setanestingCol1] = useState(true);
    const [anestingCol2, setanestingCol2] = useState(false);
    const t_anestingCol1 = () => {
        setanestingCol1(!anestingCol1);
        setanestingCol2(false);
    };

    const [bnestingCol1, setbnestingCol1] = useState(false);
    const t_bnestingCol1 = () => {
        setbnestingCol1(!bnestingCol1);
    };
    return (
        <React.Fragment>

            <Card>
                <div className="live-preview">
                    <Accordion className="custom-accordionwithicon custom-accordion-border accordion-border-box accordion-secondary" id="accordionnesting">
                        <AccordionItem>
                            <h2 className="accordion-header" id="accordionnestingExample1">
                                <button
                                    className={classnames("accordion-button", { collapsed: !nestingCol1 })} type="button" onClick={t_nestingCol1} style={{ cursor: "pointer" }} >
                                    172.27.1.106
                                </button>
                            </h2>

                            <Collapse isOpen={nestingCol1} className="accordion-collapse" id="accor_nestingExamplecollapse1" >
                                <div >
                                    <div className="accordion nesting2-accordion custom-accordionwithicon accordion-border-box" id="accordionnesting2">
                                        <AccordionItem>
                                            <h2 className="accordion-header" id="accordionnesting2Example1">
                                                <button
                                                    className={classnames("accordion-button", { collapsed: !anestingCol1 })} type="button" onClick={t_anestingCol1} style={{ cursor: "pointer" }} >
                                                    Interfaces
                                                </button>
                                            </h2>

                                            <Collapse isOpen={anestingCol1} className="accordion-collapse" id="accor_nesting2Examplecollapse1" >
                                                <div className="accordion-body">
                                                    <div className="accordion nesting4-accordion custom-accordionwithicon accordion-border-box" id="accordionnesting4">
                                                        <Grid
                                                            item
                                                            xs="auto" sm="auto" md="auto"
                                                            key="1"
                                                            direction="column"
                                                            justifyContent="center"
                                                            alignItems="flex-start"

                                                        >
                                                            <Card key="1">
                                                                interface1
                                                            </Card>

                                                        </Grid>
                                                    </div>
                                                </div>
                                            </Collapse>
                                        </AccordionItem>
                                    </div>
                                </div>
                            </Collapse>
                        </AccordionItem>
                    </Accordion>
                </div>


            </Card>

        </React.Fragment>
    );
};

export default UiAccordions;