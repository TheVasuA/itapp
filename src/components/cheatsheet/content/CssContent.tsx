export default function CssContent() {
  return (
    <>
    <section id="css">
        {/* The page title lives in the DevCheet doc header (app/css/page.tsx). */}
        <section id="css-structure">
            <h2>Basic structure (
                <a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference">reference</a>)</h2>
            <div className="snippet span-3">
                <h2>Selectors</h2>
                <div className="ex-css">
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;element&gt;</code>
                        </div>
                        <code>element</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;element className=&quot;a&quot;&gt;</code>
                        </div>
                        <code>.a</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;element id=&quot;id&quot;&gt;</code>
                        </div>
                        <code>#id</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;element className=&quot;a b&quot;&gt;</code>
                        </div>
                        <code>element.a.b</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;any&gt;</code>
                        </div>
                        <code>*</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-3">
                <h2>Combinators</h2>
                <div className="ex-css">
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;parent&gt;</code>
                            <code>  &vellip;</code>
                            <code>  &lt;descendant&gt;</code>
                        </div>
                        <code>parent descendant</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;parent&gt;</code>
                            <code>  &lt;child&gt;</code>
                        </div>
                        <code>parent {'>'} child</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;sibling&gt;</code>
                            <code>&lt;self&gt;</code>
                        </div>
                        <code>sibling + self</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-css-element">
                            <code>&lt;sibling&gt;</code>
                            <code>&lt;self&gt;</code>
                            <code>  &vellip;</code>
                            <code>&lt;self&gt;</code>
                        </div>
                        <code>sibling ~ self</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Attribute selectors</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=*&gt;</code>
                            </div>
                            <code>div[attr]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;value&quot;&gt;</code>
                            </div>
                            <code>div[attr=&quot;value&quot;]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;v1 v2&quot;&gt;</code>
                            </div>
                            <code>div[attr~=&quot;v1&quot;]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;value&quot;&gt;</code>
                                <code>&lt;div attr=&quot;value-*&quot;&gt;</code>
                            </div>
                            <code>div[attr|=&quot;value&quot;]</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;value*&quot;&gt;</code>
                            </div>
                            <code>div[attr^=&quot;value&quot;]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;*value&quot;&gt;</code>
                            </div>
                            <code>div[attr$=&quot;value&quot;]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;*value*&quot;&gt;</code>
                            </div>
                            <code>div[attr*=&quot;value&quot;]</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-css-element">
                                <code>&lt;div attr=&quot;VaLuE&quot;&gt;</code>
                            </div>
                            <code>div[attr=&quot;value&quot; i]</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Variables</h2>
                <div className="ex-css">
                    <div className="codeblock">
                        <code>:root {"{"}</code>
                        <code>    --bg-color: white;</code>
                        <code>{"}"}</code>
                        <code></code>
                        <code>.class {"{"}</code>
                        <code>    background-color: var(--bg-color);</code>
                        <code>{"}"}</code>
                    </div>
                </div>
            </div>
        </section>
        {/* End section CSS basic structure */}

        <section id="css-pseudo">
            <h2>Pseudo</h2>
            <div className="snippet span-4">
                <h2>Pseudo classes</h2>
                <div className="codeblock">
                    <div className="ex-pseudo">
                        <a className="ps-link" id="css-pseudo-1" href="#css-pseudo-1">link one</a>
                        <a className="ps-link" id="css-pseudo-2" href="#css-pseudo-2">link two</a>
                        <a className="ps-link" id="css-pseudo-3" href="#css-pseudo-3">link three</a>
                    </div>
                    <code>a:link {"{"} background-color: yellow {"}"}</code>
                    <code>a:visited {"{"} background-color: #ccc {"}"}</code>
                    <code>a:hover {"{"} background-color: green {"}"}</code>
                    <code>a:active {"{"} background-color: red {"}"}</code>
                </div>
                <div className="codeblock">
                    <div className="ex-pseudo">
                        <a className="ps-active">I&#39;m red when clicked</a>
                    </div>
                    <code>a:active {"{"} background-color: red {"}"}</code>
                </div>
                <div className="codeblock">
                    <div className="ex-pseudo">
                        <a className="ps-hover">I&#39;m green when hovering</a>
                    </div>
                    <code>a:hover {"{"} background-color: green {"}"}</code>
                </div>
                <div className="codeblock">
                    <div className="ex-pseudo">
                        <a className="ps-target" id="css-pseudo-target">I&#39;m red when I&#39;m the active target.</a>
                        <a className="ps-plain" href="#css-pseudo-target">This links to the target above.</a>
                        <a className="ps-plain" href="#css-pseudo-nonexistent">This links to a nonexistent target.</a>
                    </div>
                    <code>a:target {"{"} background-color: red {"}"}</code>
                </div>
            </div>
            <div className="snippet span-8">
                <h2>Pseudo elements</h2>
                <div className="grid col-2">
                    <div className="codeblock">
                        <div className="ex-pseudo">
                            <a className="ps-after">The element content.</a>
                        </div>
                        <code>a::after {"{"} </code>
                        <code>  content:&quot; The added content. &quot;;</code>
                        <code>  color: green;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-pseudo">
                            <a className="ps-before">The element content.</a>
                        </div>
                        <code>a::before {"{"} </code>
                        <code>  content:&quot; The added content. &quot;;</code>
                        <code>  color: green;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-pseudo">
                            <a className="underline">An underline.</a>
                        </div>
                        <code>.underline {"{"}</code>
                        <code>    position: relative;</code>
                        <code>{"}"}</code>
                        <code></code>
                        <code>.underline::after {"{"}</code>
                        <code>    position: absolute;</code>
                        <code>    content: &quot; &quot;;</code>
                        <code>    display: block;</code>
                        <code>    border-top: 1px solid #999;</code>
                        <code>    width: 70%;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-pseudo">
                            <a className="overline">An overline.</a>
                        </div>
                        <code>.overline {"{"}</code>
                        <code>    position: relative;</code>
                        <code>{"}"}</code>
                        <code></code>
                        <code>.overline::before {"{"}</code>
                        <code>    position: absolute;</code>
                        <code>    content: &quot; &quot;;</code>
                        <code>    display: block;</code>
                        <code>    border-bottom: 1px solid #999;</code>
                        <code>    width: 70%;</code>
                        <code>{"}"}</code>
                    </div>
                </div>
            </div>
        </section>

        <section id="css-fonts">
            <h2>Fonts</h2>
            <div className="snippet span-3">
                <h2 className="code">font-family:</h2>
                <div className="codeblock">
                    <div className="font-example" style={{fontFamily: "\"Times New Roman\", serif"}}>Aa Bb Cc</div>
                    <code>&quot;Times New Roman&quot;, serif;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontFamily: "\"Arial\", sans-serif"}}>Aa Bb Cc</div>
                    <code>&quot;Arial&quot;, sans-serif;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontFamily: "\"Courier\", monospace"}}>Aa Bb Cc</div>
                    <code>&quot;Courier&quot;, monospace;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontFamily: "\"Source Sans Pro\", sans-serif"}}>Aa Bb Cc</div>
                    <code>&quot;Source Sans Pro&quot;, sans-serif;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontFamily: "\"Source Code Pro\", monospace"}}>Aa Bb Cc</div>
                    <code>&quot;Source Code Pro&quot;, monospace;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2 className="code">font-size:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "xx-large"}}>Aa</div>
                            <code>xx-large;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "x-large"}}>Aa</div>
                            <code>x-large;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "large"}}>Aa</div>
                            <code>large;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "medium"}}>Aa</div>
                            <code>medium;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "small"}}>Aa</div>
                            <code>small;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "x-small"}}>Aa</div>
                            <code>x-small;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "32px"}}>Aa</div>
                            <code>32px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "24px"}}>Aa</div>
                            <code>24px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "18px"}}>Aa</div>
                            <code>18px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "16px"}}>Aa</div>
                            <code>16px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "13px"}}>Aa</div>
                            <code>13px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "10px"}}>Aa</div>
                            <code>10px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "8px"}}>Aa</div>
                            <code>8px;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "2em"}}>Aa</div>
                            <code>2em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "1.5em"}}>Aa</div>
                            <code>1.5em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "1.125em"}}>Aa</div>
                            <code>1.125em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "1em"}}>Aa</div>
                            <code>1em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "0.813em"}}>Aa</div>
                            <code>0.813em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "0.625em"}}>Aa</div>
                            <code>0.625em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "0.5em"}}>Aa</div>
                            <code>0.5em;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "200%"}}>Aa</div>
                            <code>200%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "150%"}}>Aa</div>
                            <code>150%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "112.5%"}}>Aa</div>
                            <code>112.5%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "100%"}}>Aa</div>
                            <code>100%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "81.3%"}}>Aa</div>
                            <code>81.3%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "62.5%"}}>Aa</div>
                            <code>62.5%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontSize: "50%"}}>Aa</div>
                            <code>50%;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">font-weight:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "lighter"}}>Aa</div>
                            <code>lighter;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "normal"}}>Aa</div>
                            <code>normal;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "bolder"}}>Aa</div>
                            <code>bolder;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "300"}}>Aa</div>
                            <code>300;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "400"}}>Aa</div>
                            <code>400;</code>
                        </div>
                        <div className="codeblock">
                            <div className="font-example" style={{fontWeight: "700"}}>Aa</div>
                            <code>700;</code>
                        </div>
                    </div>
                </div>
            </div>

            <div className="snippet span-4">
                <h2>Misc font properties</h2>
                <div className="codeblock">
                    <div className="font-example" style={{fontStyle: "italic"}}>Aa Bb Cc</div>
                    <code>font-style: italic;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontVariant: "small-caps"}}>Aa Bb Cc</div>
                    <code>font-variant: small-caps;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontKerning: "none", fontSize: "14pt"}}>AVAVAV|AVAVAV|AVAVAV|AVAVAV</div>
                    <code>font-kerning: none;</code>
                </div>
                <div className="codeblock">
                    <div className="font-example" style={{fontKerning: "normal", fontSize: "14pt"}}>AVAVAV|AVAVAV|AVAVAV|AVAVAV</div>
                    <code>font-kerning: normal;</code>
                </div>
            </div>

            {/* <div className="snippet">
                <h2>Source Pro</h2>
                <div className="codeblock narrow">
                    <code>&lt;link href=&quot;https://fonts.googleapis.com/css?family=Source+Code+Pro&quot; rel=&quot;stylesheet&quot;&gt;</code>
                    <code>&lt;link href=&quot;https://fonts.googleapis.com/css?family=Source+Sans+Pro:300,400&quot; rel=&quot;stylesheet&quot;&gt;</code>
                </div>
            </div> */}
        </section>
        {/* Section Fonts */}

        <section id="css-text">
            <h2>Text and inline elements</h2>
            <div className="snippet span-2">
                <h2 className="code">text-align:</h2>
                <div className="codeblock">
                    <div className="text-example align" style={{textAlign: "left"}}>
                        abc abc abc abc abc abc
                    </div>
                    <code>left;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example align" style={{textAlign: "center"}}>
                        abc abc abc abc abc abc
                    </div>
                    <code>center;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example align" style={{textAlign: "right"}}>
                        abc abc abc abc abc abc
                    </div>
                    <code>right;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example align" style={{textAlign: "justify"}}>
                        abc abc abc abc abc abc
                    </div>
                    <code>justify;</code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">line-height:</h2>
                <div className="codeblock">
                    <div className="text-example" style={{lineHeight: "0.8em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>0.8em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{lineHeight: "1em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>1em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{lineHeight: "1.5em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>1.5em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{lineHeight: "2em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>2em;</code>
                </div>
            </div>
            <div className="snippet span-3">
                <h2 className="code">word-spacing:</h2>
                <div className="codeblock">
                    <div className="text-example" style={{wordSpacing: "0.1em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>0.1em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{wordSpacing: "0.3em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>0.3em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{wordSpacing: "0.5em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>0.5em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{wordSpacing: "1em"}}>
                        abc abc abc abc
                        <br /> abc abc abc abc
                        <br /> abc abc abc abc
                        <br />
                    </div>
                    <code>1em;</code>
                </div>
            </div>
            <div className="snippet span-3">
                <h2 className="code">letter-spacing:</h2>
                <div className="codeblock">
                    <div className="text-example" style={{letterSpacing: "0.1em"}}>
                        abc abc
                        <br /> abc abc
                        <br /> abc abc
                        <br />
                    </div>
                    <code>0.1em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{letterSpacing: "0.3em"}}>
                        abc abc
                        <br /> abc abc
                        <br /> abc abc
                        <br />
                    </div>
                    <code>0.3em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{letterSpacing: "0.5em"}}>
                        abc abc
                        <br /> abc abc
                        <br /> abc abc
                        <br />
                    </div>
                    <code>0.5em;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{letterSpacing: "1em"}}>
                        abc abc
                        <br /> abc abc
                        <br /> abc abc
                        <br />
                    </div>
                    <code>1em;</code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">text-transform:</h2>
                <div className="codeblock">
                    <div className="text-example" style={{textTransform: "none"}}>
                        abc ABC
                        <br />
                    </div>
                    <code>none;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{textTransform: "capitalize"}}>
                        abc ABC
                        <br />
                    </div>
                    <code>capitalize;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{textTransform: "lowercase"}}>
                        abc ABC
                        <br />
                    </div>
                    <code>lowercase;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example" style={{textTransform: "uppercase"}}>
                        abc ABC
                        <br />
                    </div>
                    <code>uppercase;</code>
                </div>
            </div>
            <div className="snippet span-8" id="css-text-vertical-align">
                <h2 className="code">vertical-align:</h2>
                <div className="grid col-2">
                    <div className="callout">
                        <div className="ex-vertical-align-text">
                            <div className="ex-align-box">box</div>
                        </div>
                        <span className="code">line-height = height</span>
                    </div>
                    <div className="callout">
                        <div className="ex-vertical-align-text">
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                            <div className="ex-align-box"></div>
                        </div>
                        {/* Caption for the demo above, not a section subtitle. */}
                        <p className="ex-legend">Inline block without text</p>
                    </div>
                </div>
                <div className="grid col-4">
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <div className="ex-align-box">box</div>
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                        </div>
                        <code>baseline;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <div className="ex-align-box">box</div>
                            <span className="ex-align-text" style={{verticalAlign: "top"}}>top</span>
                        </div>
                        <code>top;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <div className="ex-align-box">box</div>
                            <span className="ex-align-text" style={{verticalAlign: "middle"}}>middle</span>
                        </div>
                        <code>middle;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <div className="ex-align-box">box</div>
                            <span className="ex-align-text" style={{verticalAlign: "bottom"}}>bottom</span>
                        </div>
                        <code>bottom;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                            <span className="ex-align-text" style={{verticalAlign: "super"}}>super</span>
                        </div>
                        <code>super;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                            <span className="ex-align-text" style={{verticalAlign: "sub"}}>sub</span>
                        </div>
                        <code>sub;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                            <span className="ex-align-text" style={{verticalAlign: "50%"}}>50%</span>
                        </div>
                        <code>50%;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-vertical-align-text">
                            <span className="ex-align-text" style={{verticalAlign: "baseline"}}>base</span>
                            <span className="ex-align-text" style={{verticalAlign: "-50%"}}>-50%</span>
                        </div>
                        <code>-50%;</code>
                    </div>
                </div>
            </div>
        </section>
        <section id="css-list">
            <h2>Lists</h2>
            <div className="snippet span-10">
                <h2 className="code">list-style:</h2>
                <div className="grid col-4">
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "none"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>none;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "circle"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>circle;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "decimal"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>decimal;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "disc"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>disc;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "lower-alpha"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>lower-alpha;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "lower-roman"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>lower-roman;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "upper-alpha"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>upper-alpha;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "upper-roman"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>upper-roman;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "inside lower-roman"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>inside lower-roman;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "outside lower-roman"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>outside lower-roman;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-list">
                            <ul style={{listStyle: "url( 'https://mdn.mozillademos.org/files/11981/starsolid.gif')"}}>
                                <li>first</li>
                                <li>second</li>
                                <li>third</li>
                            </ul>
                        </div>
                        <code>url(&#39;...&#39;);</code>
                    </div>
                </div>
            </div>
        </section>

        <section id="css-box">
            <h2>Box model</h2>
            <div className="snippet span-3" id="css-box-display">
                <h2 className="code">display:</h2>
                <div className="codeblock">
                    <div className="text-example">
                        <div className="box placeholder"></div>
                        <div className="box none">x</div>
                        <div className="box none">y</div>
                        <div className="box none">z</div>
                        <div className="box placeholder"></div>
                    </div>
                    <code>none;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example">
                        <div className="box placeholder"></div>
                        <div className="box block">x</div>
                        <div className="box block">y</div>
                        <div className="box block">z</div>
                        <div className="box placeholder"></div>
                    </div>
                    <code>block;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example">
                        <div className="box placeholder"></div>
                        <div className="box inline-block">x</div>
                        <div className="box inline-block">y</div>
                        <div className="box inline-block">z</div>
                        <div className="box placeholder"></div>
                    </div>
                    <code>inline-block;</code>
                </div>
                <div className="codeblock">
                    <div className="text-example">
                        <div className="box placeholder"></div>
                        <div className="box inline">x</div>
                        <div className="box inline">y</div>
                        <div className="box inline">z</div>
                        <div className="box placeholder"></div>
                    </div>
                    <code>inline;</code>
                    <p className="tooltip">Inline elements have no padding or margin.</p>
                </div>
            </div>
            <div className="snippet span-3" id="css-box-sizing">
                <h2 className="code">box-sizing:</h2>
                <div className="codeblock">
                    <div className="ex-box-sizing">
                        <div className="margin-box">
                            <code>margin</code>
                            <div className="border-box">
                                <code>border</code>
                                <div className="padding-box">
                                    <code>padding</code>
                                    <div className="content-box highlight-border">
                                        <code>content</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <code>content-box;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-box-sizing">
                        <div className="margin-box">
                            <code>margin</code>
                            <div className="border-box highlight-border">
                                <code>border</code>
                                <div className="padding-box">
                                    <code>padding</code>
                                    <div className="content-box">
                                        <code>content</code>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <code>border-box;</code>
                </div>
            </div>
            <div className="snippet" id="css-width">
                <h2 className="code">width:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="bar" style={{width: "100px"}}></div>
                            <code>100px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "50px"}}></div>
                            <code>50px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "20px"}}></div>
                            <code>20px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "8px"}}></div>
                            <code>8px;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="bar" style={{width: "10em"}}></div>
                            <code>10em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "4em"}}></div>
                            <code>4em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "1em"}}></div>
                            <code>1em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "0.5em"}}></div>
                            <code>0.5em;</code>
                        </div>
                    </div>
                    {/* %-widths happen to work here because div tags are 
                    `display: block` by default, and by default and expand
                    their width to the entire line. The codeblocks below
                    are doing this, making %-widths of the div.bar work.
                    This doesn't work for heights because blocks don't 
                    expand their heights by default, only widths. */}
                    <div className="column" style={{width: "10em"}}>
                        <div className="codeblock">
                            <div className="bar" style={{width: "100%"}}></div>
                            <code>100%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "40%"}}></div>
                            <code>40%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "20%"}}></div>
                            <code>20%;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar" style={{width: "10%"}}></div>
                            <code>10%;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-4">
                <h2 className="code">height:</h2>
                <div className="flex-column">
                    <div className="ex-css-height">
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "100px"}}></div>
                            <code>100px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "50px"}}></div>
                            <code>50px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "20px"}}></div>
                            <code>20px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "8px"}}></div>
                            <code>8px;</code>
                        </div>
                    </div>
                    <div className="ex-css-height">
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "10em"}}></div>
                            <code>10em; </code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "4em"}}></div>
                            <code>4em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "1em"}}></div>
                            <code>1em;</code>
                        </div>
                        <div className="codeblock">
                            <div className="bar vertical" style={{height: "0.5em"}}></div>
                            <code>0.5em;</code>
                        </div>
                    </div>
                    {/* Percentage heights (and widths) are difficult because they require their immediate
                    parent element to have a height property that is a concrete value, or else set to a
                    percentage where the parent's parent has a concrete value. Blocks expand horizontally
                    but no vertically, so it's harder to use %-heights. A flex auto height is not sufficient.
                     Avoid % heights and use flexbox instead. */}
                    {/* <div className="flex noborder align-end height-12">
                        <div className="codeblock height-10">
                            <div className="bar vertical" style={{height: "90%"}}></div>
                            <code className="absolute">90%;  </code>
                        </div>
                        <div className="codeblock height-10">
                            <div className="bar vertical" style={{height: "40%"}}></div>
                            <code>40%;</code>
                        </div>
                        <div className="codeblock height-10">
                            <div className="bar vertical" style={{height: "20%"}}></div>
                            <code>20%;</code>
                        </div>
                        <div className="codeblock height-10">
                            <div className="bar vertical" style={{height: "10%"}}></div>
                            <code>10%;</code>
                        </div>
                    </div> */}
                </div>
            </div>
            <div className="snippet" id="css-padding">
                <h2 className="code">padding:</h2>
                <div className="grid col-3 center">
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "4px"}}>
                            <div className="box absolute" style={{top: "4px", left: "4px"}}></div>
                        </div>
                        <code>4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "10px"}}>
                            <div className="box absolute" style={{top: "10px", left: "10px"}}></div>
                        </div>
                        <code>10px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "20px"}}>
                            <div className="box absolute" style={{top: "20px", left: "20px"}}></div>
                        </div>
                        <code>20px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "4px 0"}}>
                            <div className="box absolute" style={{top: "4px", left: "0"}}></div>
                        </div>
                        <code>4px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "10px 0"}}>
                            <div className="box absolute" style={{top: "10px", left: "0px"}}></div>
                        </div>
                        <code>10px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "20px 0"}}>
                            <div className="box absolute" style={{top: "20px", left: "0px"}}></div>
                        </div>
                        <code>20px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "0 4px"}}>
                            <div className="box absolute" style={{top: "0", left: "4px"}}></div>
                        </div>
                        <code>0 4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "0 10px"}}>
                            <div className="box absolute" style={{top: "0", left: "10px"}}></div>
                        </div>
                        <code>0 10px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box ex-padding" style={{padding: "0 20px"}}>
                            <div className="box absolute" style={{top: "0", left: "20px"}}></div>
                        </div>
                        <code>0 20px;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2>Other padding</h2>
                <div className="flex-column">
                    <div className="codeblock">
                        <code>padding-top: 20px;</code>
                    </div>
                    <div className="flex-column">
                        <div className="box ex-padding" style={{paddingTop: "20px"}}>
                            <div className="box absolute" style={{top: "20px", left: "0"}}></div>
                        </div>
                        <div className="flex-row">
                            <div className="codeblock">
                                <code>padding-left: <br />20px;</code>
                            </div>
                            <div className="box ex-padding" style={{paddingLeft: "20px"}}>
                                <div className="box absolute" style={{top: "0", left: "20px"}}></div>
                            </div>
                            <div className="box invisible"></div>
                            <div className="box ex-padding" style={{paddingRight: "20px"}}>
                                <div className="box absolute" style={{top: "0", right: "20px"}}></div>
                            </div>
                            <div className="codeblock">
                                <code>padding-right:<br />20px;</code>
                            </div>
                        </div>
                        <div className="box ex-padding" style={{paddingBottom: "20px"}}>
                            <div className="box absolute" style={{bottom: "20px", left: "0"}}></div>
                        </div>
                    </div>
                    <div className="codeblock">
                        <code>padding-bottom: 20px;</code>
                    </div>
                </div>
            </div>
            <div className="snippet" id="css-margin">
                <h2 className="code">margin:</h2>
                <div className="callout">
                    <div className="ex-margin" style={{position: "relative", top: "12px"}}>
                        <div className="box" style={{padding: "0", margin: "10px"}}></div>
                    </div>
                    {/* Not actually using margin collapsing to implement this 
                         because we want to show the border overlap explicitly */}
                    <div className="ex-margin">
                        <div className="box" style={{padding: "0", margin: "20px"}}></div>
                    </div>
                </div>
                <div className="grid col-3 center">
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "4px"}}></div>
                        </div>
                        <code>4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "10px"}}></div>
                        </div>
                        <code>10px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "20px"}}></div>
                        </div>
                        <code>20px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "4px 0"}}></div>
                        </div>
                        <code>4px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "10px 0"}}></div>
                        </div>
                        <code>10px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "20px 0"}}></div>
                        </div>
                        <code>20px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "0 4px"}}></div>
                        </div>
                        <code>0 4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "0 10px"}}></div>
                        </div>
                        <code>0 10px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-margin">
                            <div className="box" style={{margin: "0 20px"}}></div>
                        </div>
                        <code>0 20px;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2>Other margins</h2>
                <div className="flex-row">
                    <div className="codeblock" title="Horizontal centering for block elements">
                        <div className="ex-margin" style={{width: "300px"}}>
                            <div className="box bigger" style={{display: "block", width: "1.5em", margin: "0 auto"}}></div>
                        </div>
                        <code>margin: 0 auto;</code>
                        <p className="tooltip">Center block elements</p>
                    </div>
                </div>
                <div className="flex-column">
                    <div className="codeblock">
                        <code>margin-top: 20px;</code>
                    </div>
                    <div className="ex-margin">
                        <div className="box nomargin" style={{marginTop: "20px"}}></div>
                    </div>
                    <div className="flex-row">
                        <div className="codeblock">
                            <code>margin-left: <br />20px;</code>
                        </div>
                        <div className="ex-margin">
                            <div className="box nomargin" style={{marginLeft: "20px"}}></div>
                        </div>
                        <div className="box invisible"></div>
                        <div className="ex-margin">
                            <div className="box nomargin" style={{marginRight: "20px"}}></div>
                        </div>
                        <div className="codeblock">
                            <code>margin-right:<br />20px;</code>
                        </div>
                    </div>
                    <div className="ex-margin">
                        <div className="box nomargin" style={{marginBottom: "20px"}}></div>
                    </div>
                    <div className="codeblock">
                        <code>margin-bottom: 20px;</code>
                    </div>

                </div>
            </div>
            <div className="snippet span-4">
                <h2 className="code">overflow:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-overflow-box scroll">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur. Maecenas bibendum
                                iaculis purus eget placerat. Nunc aliquet tristique mauris, elementum suscipit ante congue
                                sit amet.
                            </div>
                            <code>scroll;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-overflow-box hidden">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur. Maecenas bibendum
                                iaculis purus eget placerat. Nunc aliquet tristique mauris, elementum suscipit ante congue
                                sit amet.
                            </div>
                            <code>hidden;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-overflow-box visible">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur. Maecenas bibendum
                                iaculis purus eget placerat. Nunc aliquet tristique mauris, elementum suscipit ante congue
                                sit amet.
                            </div>
                            <code>visible;</code>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* End section Box Model */}
        <section id="css-positioning">
            <h2>Positioning</h2>
            <div className="snippet">
                <h2 className="code">position: static;</h2>
                <div className="codeblock">
                    <div className="box placeholder"></div>
                    <div className="box" style={{position: "static"}}></div>
                    <div className="box placeholder"></div>
                </div>
            </div>
            <div className="snippet span-4">
                <h2 className="code">position: relative;</h2>
                <div className="row">
                    <div className="codeblock">
                        <div className="box placeholder"></div>
                        <div className="box" style={{position: "relative", top: "10px"}}></div>
                        <div className="box placeholder"></div>
                        <code className="nudge-top">top: 10px;</code>
                    </div>
                    <div className="codeblock nudge-top">
                        <div className="box placeholder"></div>
                        <div className="box" style={{position: "relative", bottom: "10px"}}></div>
                        <div className="box placeholder"></div>
                        <code>bottom: 10px;</code>
                    </div>
                </div>
                <div className="row">
                    <div className="codeblock">
                        <div className="box placeholder"></div>
                        <div className="box" style={{position: "relative", left: "10px"}}></div>
                        <div className="box placeholder"></div>
                        <code>left: 10px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="box placeholder"></div>
                        <div className="box" style={{position: "relative", right: "10px"}}></div>
                        <div className="box placeholder"></div>
                        <code>right: 10px;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5 span-rows-2">
                <h2 className="code">position: absolute;</h2>
                <div className="callout">
                    <code>   (relative | absolute | fixed) </code>
                    <code>                                &#8600;</code>
                    <div className="ex-positioned">
                        <div className="box biggest placeholder wider">
                            <code className="subtle">static<br />position</code>
                        </div>
                        <div className="box" style={{position: "absolute", backgroundColor: "var(--bg-color-semitransparent)"}}>
                            <code className="subtle" style={{color: "#eee", padding: "4px 10px"}}>Absolute<br />position</code>
                        </div>
                        <div className="box biggest placeholder wider">
                            <code className="subtle">static<br />position</code>
                        </div>
                        <div className="box biggest placeholder wider">
                            <code className="subtle">static<br />position</code>
                        </div>
                    </div>
                </div>
                <div className="grid col-2">
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", left: "0", top: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>left:0; top:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", right: "0", top: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>right:0; top:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", left: "0", bottom: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>left:0; bottom:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", right: "0", bottom: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>right:0; bottom:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", left: "0", right: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>left:0; right:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", top: "0", bottom: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>top:0; bottom:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", left: "0", right: "0", top: "0", bottom: "0"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>left:0; right:0;</code>
                        <code>top:0; bottom:0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-positioned">
                            <div className="box biggest placeholder"></div>
                            <div className="box" style={{position: "absolute", left: "10%", right: "10%", top: "10%", bottom: "10%"}}></div>
                            <div className="box biggest placeholder"></div>
                            <div className="box biggest placeholder"></div>
                        </div>
                        <code>left:10%; right:10%;</code>
                        <code>top:10%; bottom:10%;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2 className="code">position: fixed;</h2>
                <code>      viewport</code>
                <code>            &#8600;</code>
                <code></code>
                <iframe style={{height: "65%", width: "90%"}} id="css-positioning-fixed" src="/fixed-position-example.html"></iframe>
            </div>
            <div className="snippet span-4">
                <h2 className="code">float:</h2>
                <div className="codeblock">
                    <div className="ex-float">
                        <div className="box placeholder"></div>
                        <div className="box placeholder"></div>
                        <div className="box placeholder"></div>
                        <div className="box float-left" style={{float: "left"}}></div>
                    </div>
                    <code>left;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-float">
                        <div className="box placeholder"></div>
                        <div className="box placeholder"></div>
                        <div className="box placeholder"></div>
                        <div className="box" style={{float: "right"}}></div>
                    </div>
                    <code>right;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-float">
                        <div className="box biggest" style={{float: "left"}}></div>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                    </div>
                    <code>left;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-float">
                        <div className="box biggest" style={{float: "right"}}></div>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                    </div>
                    <code>right;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2 className="code">clear:</h2>
                <div className="codeblock">
                    <div className="ex-clear-row">
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "left"}}>float:
                                <br />left</div>
                            <p style={{clear: "left"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "right"}}>float:
                                <br />right</div>
                            <p style={{clear: "left"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                    </div>
                    <code>clear: left;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-clear-row">
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "left"}}>float:
                                <br />left</div>
                            <p style={{clear: "right"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "right"}}>float:
                                <br />right</div>
                            <p style={{clear: "right"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                    </div>
                    <code>clear: right;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-clear-row">
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "left"}}>float:
                                <br />left</div>
                            <p style={{clear: "both"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                        <div className="ex-clear">
                            <div className="box to-clear" style={{float: "right"}}>float:
                                <br />right</div>
                            <p style={{clear: "both"}}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer aliquam leo fringilla hendrerit efficitur.
                            </p>
                        </div>
                    </div>
                    <code>clear: both;</code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">z-index:</h2>
                <div className="codeblock">
                    <div className="ex-zindex">
                        <div className="box box-zindex placeholder" style={{zIndex: "20"}}>20</div>
                        <div className="box box-zindex" style={{zIndex: "0"}}>0</div>
                    </div>
                    <code>0;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-zindex">
                        <div className="box box-zindex placeholder" style={{zIndex: "20"}}>20</div>
                        <div className="box box-zindex" style={{zIndex: "20"}}>20</div>
                    </div>
                    <code>20;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-zindex">
                        <div className="box box-zindex placeholder" style={{zIndex: "20"}}>20</div>
                        <div className="box box-zindex" style={{zIndex: "100"}}>100</div>
                    </div>
                    <code>100;</code>
                </div>
            </div>
        </section>
        {/* End section Positioning */}

        <section id="css-flexbox-containers">
            <h2>Flexbox containers</h2>
            <div className="snippet">
                <h2 className="code">display:</h2>
                <div className="codeblock" title="A block using flexbox for child elements">
                    <div className="box placeholder"></div>
                    <div className="flex">
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <div className="box placeholder"></div>
                    <code>flex;</code>
                </div>
                <div className="codeblock" title="An inline block using flexbox for child elements">
                    <div className="box placeholder"></div>
                    <div className="flex inline">
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <div className="box placeholder"></div>
                    <code>inline-flex;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2 className="code">flex-flow:</h2>
                <div className="container">
                    <div className="codeblock">
                        <code>&lt;flex-direction&gt; &lt;flex-wrap&gt;;</code>
                    </div>
                    <div className="flex ex-flow">
                        <div className="snippet">
                            <h2 className="code">flex-direction: </h2>
                            <div className="grid col-2">
                                <div className="codeblock">
                                    <div className="flex" style={{flexDirection: "row"}}>
                                        <div className="box">1</div>
                                        <div className="box">2</div>
                                        <div className="box">3</div>
                                    </div>
                                    <code className="center">row;</code>
                                </div>
                                <div className="codeblock">
                                    <div className="flex" style={{flexDirection: "row-reverse"}}>
                                        <div className="box">1</div>
                                        <div className="box">2</div>
                                        <div className="box">3</div>
                                    </div>
                                    <code>row-reverse;</code>
                                </div>
                                <div className="codeblock">
                                    <div className="flex" style={{flexDirection: "column"}}>
                                        <div className="box">1</div>
                                        <div className="box">2</div>
                                        <div className="box">3</div>
                                    </div>
                                    <code>column;</code>
                                </div>
                                <div className="codeblock">
                                    <div className="flex" style={{flexDirection: "column-reverse"}}>
                                        <div className="box">1</div>
                                        <div className="box">2</div>
                                        <div className="box">3</div>
                                    </div>
                                    <code>column-reverse;</code>
                                </div>
                            </div>
                        </div>
                        <div className="snippet">
                            <h2 className="code">flex-wrap:</h2>
                            <div className="codeblock">
                                <div className="flex ex-wrap" style={{flexWrap: "wrap"}}>
                                    <div className="box">1</div>
                                    <div className="box">2</div>
                                    <div className="box">3</div>
                                    <div className="box">4</div>
                                    <div className="box">5</div>
                                    <div className="box">6</div>
                                    <div className="box">7</div>
                                    <div className="box">8</div>
                                    <div className="box">9</div>
                                    <div className="box">10</div>
                                </div>
                                <code>wrap;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex ex-wrap" style={{flexWrap: "nowrap", overflow: "scroll"}}>
                                    <div className="box">1</div>
                                    <div className="box">2</div>
                                    <div className="box">3</div>
                                    <div className="box">4</div>
                                    <div className="box">5</div>
                                    <div className="box">6</div>
                                    <div className="box">7</div>
                                    <div className="box">8</div>
                                    <div className="box">9</div>
                                    <div className="box">10</div>
                                </div>
                                <code>nowrap;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex ex-wrap" style={{flexWrap: "wrap-reverse"}}>
                                    <div className="box">1</div>
                                    <div className="box">2</div>
                                    <div className="box">3</div>
                                    <div className="box">4</div>
                                    <div className="box">5</div>
                                    <div className="box">6</div>
                                    <div className="box">7</div>
                                    <div className="box">8</div>
                                    <div className="box">9</div>
                                    <div className="box">10</div>
                                </div>
                                <code>wrap-reverse;</code>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">justify-content:</h2>
                <div className="codeblock" title="Justify items at the start of the flexbox container along main axis">
                    <div className="flex" style={{justifyContent: "flex-start"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>flex-start;</code>
                </div>
                <div className="codeblock" title="Justify items at the center of the flexbox container along main axis">
                    <div className="flex" style={{justifyContent: "center"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>center;</code>
                </div>
                <div className="codeblock" title="Justify items at the end of the flexbox container along main axis">
                    <div className="flex" style={{justifyContent: "flex-end"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>flex-end;</code>
                </div>
                <div className="codeblock" title="Justify items with equal space between items along main axis">
                    <div className="flex" style={{justifyContent: "space-between"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>space-between;</code>
                </div>
                <div className="codeblock" title="Justify items with equal space on either side of each item along main axis">
                    <div className="flex" style={{justifyContent: "space-around"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>space-around;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2 className="code">align-items:</h2>
                <div className="grid col-3">
                    <div className="codeblock">
                        <div className="flex ex-align-items" style={{alignItems: "flex-start"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>flex-start;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-items" style={{alignItems: "center"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>center;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-items" style={{alignItems: "flex-end"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>flex-end;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-items" style={{alignItems: "baseline"}}>
                            <div className="line"></div>
                            <div className="box">a</div>
                            <div className="box bigger">b</div>
                            <div className="box biggest">c</div>
                        </div>
                        <code>baseline;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-items" style={{alignItems: "stretch"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>stretch;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2 className="code">align-content:</h2>
                <div className="grid col-3">
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "flex-start"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>flex-start;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "center"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>center;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "flex-end"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>flex-end;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "space-between"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>space-between;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "space-around"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>space-around;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-content" style={{alignContent: "stretch"}}>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                            <div className="box flatter fullwidth"></div>
                        </div>
                        <code>stretch;</code>
                    </div>
                </div>
            </div>
        </section>
        {/* section Flexbox containers */}

        <section id="css-flexbox-items">
            <h2>Flexbox items</h2>
            <div className="snippet span-8">
                <h2 className="code">flex:</h2>
                <div className="container">
                    <div className="codeblock">
                        <code>&lt;flex-grow&gt; &lt;flex-shrink&gt;? || &lt;flex-basis&gt;;</code>
                    </div>
                    <div className="grid col-3">
                        <div className="snippet span-1">
                            <h2 className="code">flex-grow:</h2>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexGrow: "0"}}>0</div>
                                    <div className="box" style={{flexGrow: "0"}}>0</div>
                                </div>
                                <code>0;</code>
                                <p className="tooltip">no grow</p>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexGrow: "1"}}>1</div>
                                    <div className="box" style={{flexGrow: "1"}}>1</div>
                                </div>
                                <code>1;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexGrow: "10"}}>10</div>
                                    <div className="box placeholder" style={{flexGrow: "20"}}>20</div>
                                </div>
                                <code>10;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexGrow: "99"}}>99</div>
                                    <div className="box placeholder" style={{flexGrow: "20"}}>20</div>
                                </div>
                                <code>99;</code>
                            </div>
                        </div>
                        <div className="snippet span-1">
                            <h2 className="code">flex-shrink:</h2>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box fullwidth" style={{flexShrink: "0"}}>0</div>
                                    <div className="box fullwidth" style={{flexShrink: "0"}}>0</div>
                                </div>
                                <code>0;</code>
                                <p className="tooltip">no shrink</p>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box fullwidth" style={{flexShrink: "1"}}>1</div>
                                    <div className="box fullwidth" style={{flexShrink: "1"}}>1</div>
                                </div>
                                <code>1;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box fullwidth" style={{flexShrink: "10"}}>10</div>
                                    <div className="box fullwidth placeholder" style={{flexShrink: "20"}}>20</div>
                                </div>
                                <code>10;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box fullwidth" style={{flexShrink: "99"}}>99</div>
                                    <div className="box fullwidth placeholder" style={{flexShrink: "20"}}>20</div>
                                </div>
                                <code>99;</code>
                            </div>
                        </div>
                        <div className="snippet span-1" title="Flex item 's initial size along main axis">
                            <h2 className="code">flex-basis:</h2>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexBasis: "content"}}>abc</div>
                                </div>
                                <code>content;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexBasis: "50px"}}>abc</div>
                                </div>
                                <code>50px;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexBasis: "50%"}}>abc</div>
                                </div>
                                <code>50%;</code>
                            </div>
                            <div className="codeblock">
                                <div className="flex">
                                    <div className="box" style={{flexBasis: "100%"}}>abc</div>
                                </div>
                                <code>100%;</code>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2 className="code">align-self:</h2>
                <div className="grid col-3">
                    <div className="codeblock">
                        <div className="flex ex-align-self">
                            <div className="box placeholder"></div>
                            <div className="box" style={{alignSelf: "flex-start"}}></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>flex-start;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-self">
                            <div className="box placeholder"></div>
                            <div className="box" style={{alignSelf: "center"}}></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>center;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-self">
                            <div className="box placeholder"></div>
                            <div className="box" style={{alignSelf: "flex-end"}}></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>flex-end;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-self">
                            <div className="box placeholder">a</div>
                            <div className="line-short" style={{alignSelf: "baseline"}}></div>
                            <div className="box" style={{alignSelf: "baseline"}}>b</div>
                            <div className="box bigger" style={{alignSelf: "baseline"}}>c</div>
                        </div>
                        <code>baseline;</code>
                    </div>
                    <div className="codeblock">
                        <div className="flex ex-align-self">
                            <div className="box placeholder"></div>
                            <div className="box" style={{alignSelf: "stretch"}}></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>stretch;</code>
                    </div>
                </div>
            </div>
            <div className="snippet" title="Higher order items appear after lower order items. Samer order items appear in source order. Default 0.">
                <h2 className="code">order:</h2>
                <div className="codeblock">
                    <code>&lt;div className=&quot;first&quot;&gt;1&lt;/div&gt;</code>
                    <code>&lt;div className=&quot;second&quot;&gt;2&lt;/div&gt;</code>
                    <code>&lt;div className=&quot;third&quot;&gt;3&lt;/div&gt;</code>
                </div>
                <div className="codeblock">
                    <div className="flex">
                        <div className="box first">1</div>
                        <div className="box second">2</div>
                        <div className="box third">3</div>
                    </div>
                    <code>.first, .second {"{"}</code>
                    <code>  order: 1;</code>
                    <code>{"}"}</code>
                </div>
            </div>
        </section>
        {/* section Flexbox items */}

        <section className="css-grid-containers">
            <h2>Grid containers</h2>
            <div className="snippet" id="css-grid-display">
                <h2 className="code">display:</h2>
                <div className="codeblock">
                    <div className="box placeholder"></div>
                    <div className="ex-grid" style={{gridTemplateColumns: "1fr 1fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <div className="box placeholder"></div>
                    <code>grid;</code>
                </div>
                <div className="codeblock">
                    <div className="box placeholder"></div>
                    <div className="ex-grid" style={{display: "inline-grid", gridTemplateColumns: "1fr 1fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <div className="box placeholder"></div>
                    <code>inline-grid;</code>
                </div>
            </div>
            <div className="snippet span-4" id="css-grid-template-columns">
                <h2 className="code">grid-template-columns:</h2>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "1fr 1fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>1fr 1fr;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "1fr 2fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>1fr 2fr;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "1fr 2fr 1fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>1fr 2fr 1fr;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "50% 1fr 2fr"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>50% 1fr 2fr;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "repeat(12, 1fr)"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>repeat(12, 1fr);</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridTemplateColumns: "auto auto"}}>
                        <div className="box">fit</div>
                        <div className="box">long content</div>
                    </div>
                    <code>auto auto;</code>
                </div>
            </div>
            <div className="snippet span-4" id="css-grid-template-rows">
                <h2 className="code">grid-template-rows:</h2>
                <div className="grid-template-rows-container">
                    <div className="codeblock">
                        <div className="ex-grid inline" style={{gridTemplateRows: "1fr 1fr"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>1fr 1fr;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid inline" style={{gridTemplateRows: "1fr 2fr"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>1fr 2fr;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid inline" style={{gridTemplateRows: "1fr 2fr 1fr"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>1fr 2fr 1fr;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid inline" style={{gridTemplateRows: "repeat(4, 1fr)"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>repeat(4, 1fr);</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-4" id="css-grid-gap">
                <h2 className="code">grid-gap:</h2>
                <div className="callout">
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "0"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>0;</code>
                    </div>
                </div>
                <div className="grid-gap-container">
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "2px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>2px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "4px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "8px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>8px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "0 2px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>0 2px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "0 4px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>0 4px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "0 8px"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>0 8px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "2px 0"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>2px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "4px 0"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>4px 0;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-gap" style={{gridGap: "8px 0"}}>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                            <div className="box"></div>
                        </div>
                        <code>8px 0;</code>
                    </div>
                </div>
            </div>
            <div className="snippet" id="css-grid-auto">
                <h2>Implicit row and column sizes</h2>
                <div className="codeblock">
                    <div className="ex-grid" style={{display: "inline-grid", gridTemplateColumns: "1fr 1fr 1fr", gridAutoRows: "100px"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>grid-auto-rows: 100px;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-grid" style={{gridAutoColumns: "100px"}}>
                        <div className="box"></div>
                        <div className="box"></div>
                        <div className="box"></div>
                    </div>
                    <code>grid-auto-columns: 100px;</code>
                </div>
            </div>
            <div className="snippet span-5" id="css-grid-template">
                <h2 className="code">grid-template:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-grid grid-template-area" style={{gridTemplate: `'nav nav nav '   1fr
                             'left body right ' 3fr
                             'foot foot foot '  1fr
                            / 1fr  2fr  1fr`}}>
                                <div className="box" style={{gridArea: "nav"}}>nav</div>
                                <div className="box" style={{gridArea: "left"}}>left</div>
                                <div className="box" style={{gridArea: "body"}}>body</div>
                                <div className="box" style={{gridArea: "right"}}>right</div>
                                <div className="box" style={{gridArea: "foot"}}>foot</div>
                            </div>
                            <code> &quot;nav  nav  nav&quot;   1fr</code>
                            <code> &quot;left body right&quot; 3fr</code>
                            <code> &quot;foot foot foot&quot;  1fr</code>
                            <code>/ 1fr  2fr  1fr;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-grid grid-template-area" style={{gridTemplate: `'nav nav ' 1fr
                             'side body ' 3fr
                            / 1fr  2fr`}}>
                                <div className="box" style={{gridArea: "nav"}}>nav</div>
                                <div className="box" style={{gridArea: "side"}}>side</div>
                                <div className="box" style={{gridArea: "body"}}>body</div>
                            </div>
                            <code> &quot;nav  nav &quot; 1fr</code>
                            <code> &quot;side body&quot; 3fr</code>
                            <code>/ 1fr  2fr;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-grid grid-template-area" style={{gridTemplate: `'d1 d2 d3 ' 1fr
                             'd4 d5 d6 ' 1fr
                             'd7 d8 d9 ' 1fr
                             '. d0 . ' 1fr
                            / 1fr  1fr  1fr`, lineHeight: "2em"}}>
                                <div className="box" style={{gridArea: "d1"}}>1</div>
                                <div className="box" style={{gridArea: "d2"}}>2</div>
                                <div className="box" style={{gridArea: "d3"}}>3</div>
                                <div className="box" style={{gridArea: "d4"}}>4</div>
                                <div className="box" style={{gridArea: "d5"}}>5</div>
                                <div className="box" style={{gridArea: "d6"}}>6</div>
                                <div className="box" style={{gridArea: "d7"}}>7</div>
                                <div className="box" style={{gridArea: "d8"}}>8</div>
                                <div className="box" style={{gridArea: "d9"}}>9</div>
                                <div className="box" style={{gridArea: "d0"}}>0</div>
                            </div>
                            <code> &quot;d1   d2   d3&quot; 1fr</code>
                            <code> &quot;d4   d5   d6&quot; 1fr</code>
                            <code> &quot;d7   d8   d9&quot; 1fr</code>
                            <code> &quot;.    d0    .&quot; 1fr</code>
                            <code>/ 1fr  1fr  1fr;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-grid grid-template-area" style={{gridTemplate: "1fr 2fr / 1fr 2fr 1fr"}}>
                                <div className="box"></div>
                                <div className="box"></div>
                                <div className="box"></div>
                                <div className="box"></div>
                                <div className="box"></div>
                                <div className="box"></div>
                            </div>
                            <code>  1fr 2fr<br />/ 1fr 2fr 1fr;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-5" id="css-grid-auto-flow">
                <h2 className="code">grid-auto-flow:</h2>
                <div className="grid-auto-flow-container">
                    <div className="grid-heading"></div>
                    <div className="grid-heading">
                        <u>sparse</u>
                    </div>
                    <div className="grid-heading">
                        <u>dense</u>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "row"}}>
                            <div className="box">1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>row;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "row"}}>
                            <div className="box" style={{gridColumn: "2/span 1"}}>1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>row;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "row dense"}}>
                            <div className="box" style={{gridColumn: "2/span 1"}}>1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>row dense;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "column"}}>
                            <div className="box">1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>column;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "column"}}>
                            <div className="box" style={{gridRow: "2/span 1"}}>1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>column;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-auto-flow" style={{gridAutoFlow: "column dense"}}>
                            <div className="box" style={{gridRow: "2/span 1"}}>1</div>
                            <div className="box">2</div>
                            <div className="box">3</div>
                            <div className="box">4</div>
                            <div className="box">5</div>
                            <div className="box">6</div>
                        </div>
                        <code>column dense;</code>
                    </div>
                </div>
            </div>
        </section>
        {/* section Grid containers */}

        <section className="css-grid-items">
            <h2>Grid items</h2>
            <div className="snippet span-5" id="css-grid-column">
                <h2 className="code">grid-column:</h2>
                <div className="grid-column-container">
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box" style={{gridColumn: "1/span 1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridColumn: "2/span 1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>2/span 1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridColumn: "span 1/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 1/-1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box" style={{gridColumn: "1/span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box" style={{gridColumn: "1/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/-1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-column">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridColumn: "span 2/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 2/-1;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5" id="css-grid-rows">
                <h2 className="code">grid-row:</h2>
                <div className="grid-row-container">
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box" style={{gridRow: "1/span 1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridRow: "2/span 1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>2/span 1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridRow: "span 1/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 1/-1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box" style={{gridRow: "1/span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box" style={{gridRow: "1/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/-1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-row">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridRow: "span 2/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 2/-1;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5" id="css-grid-area">
                <h2 className="code">grid-area:</h2>
                <div className="grid-area-container">
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box" style={{gridArea: "span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box" style={{gridArea: "1/span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box" style={{gridArea: "1/1/span 2/span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/1/span 2/span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridArea: "1/span 2/span 2/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>1/span 2/span 2/-1;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box placeholder"></div>
                            <div className="box" style={{gridArea: "span 2/1/-1/span 2"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 2/1/-1/span 2;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-grid grid-area">
                            <div className="box" style={{gridArea: "span 2/span 2/-1/-1"}}></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                            <div className="box placeholder"></div>
                        </div>
                        <code>span 2/span 2/-1/-1;</code>
                    </div>
                </div>
            </div>
        </section>
        {/* section Grid items */}

        <section id="css-table">
            <h2>Table display</h2>
            <div className="snippet span-4" id="css-table-display">
                <h2 className="code">display:</h2>
                <div className="grid col-2" style={{alignItems: "flex-end"}}>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table className="highlight">


                            <tbody>
                                                            <tr>
                                    <td>A</td>
                                    <td>B</td>
                                </tr>
                                <tr>
                                    <td>C</td>
                                    <td>D</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>


                            <tbody>
                                                            <tr className="highlight">
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table-row;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>


                            <tbody>
                                                            <tr>
                                    <td className="cell highlight">A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table-cell;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            abc
                            <table className="highlight" style={{display: "inline-table"}}>


                            <tbody>
                                                            <tr>
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                            def
                        </div>
                        <code>inline-table;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>
                                <caption className="caption highlight">A caption</caption>
                                <tbody>
                                    <tr>
                                        <td>A1</td>
                                        <td>B1</td>
                                    </tr>
                                    <tr>
                                        <td>A2</td>
                                        <td>B2</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <code>table-caption;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Table borders</h2>
                <div className="grid col-2">
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>


                            <tbody>
                                                            <tr>
                                    <td className="border">A1</td>
                                    <td className="border">B1</td>
                                </tr>
                                <tr>
                                    <td className="border">A2</td>
                                    <td className="border">B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>td {"{"}</code>
                        <code>  border: 2px solid black;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table className="border">


                            <tbody>
                                                            <tr>
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table {"{"}</code>
                        <code>  border: 2px solid black;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>


                            <tbody>
                                                            <tr className="border">
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr className="border">
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>tr {"{"}</code>
                        <code>  border: 2px solid black;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table className="column-borders">


                            <tbody>
                                                            <tr>
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table td + td {"{"}</code>
                        <code>  border-left: 2px solid black;</code>
                        <code>{"}"}</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table className="row-borders">


                            <tbody>
                                                            <tr>
                                    <td>A1</td>
                                    <td>B1</td>
                                </tr>
                                <tr>
                                    <td>A2</td>
                                    <td>B2</td>
                                </tr>


                            </tbody>
                            </table>
                        </div>
                        <code>table tr + tr {"{"}</code>
                        <code>  border-top: 2px solid black;</code>
                        <code>{"}"}</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">border-collapse:</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="all-borders" style={{borderCollapse: "collapse"}}>


                        <tbody>
                                                    <tr>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                            </tr>


                        </tbody>
                        </table>
                    </div>
                    <code>collapse;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="all-borders" style={{borderCollapse: "separate", borderSpacing: "4px"}}>


                        <tbody>
                                                    <tr>
                                <td></td>
                                <td></td>
                            </tr>
                            <tr>
                                <td></td>
                                <td></td>
                            </tr>


                        </tbody>
                        </table>
                    </div>
                    <code>separate;</code>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">border-spacing:</h2>
                <div className="l-table">
                    <div className="row">
                        <div className="codeblock">
                            <div className="ex-table">
                                <table className="all-borders" style={{borderCollapse: "separate", borderSpacing: "0px"}}>


                                <tbody>
                                                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>


                                </tbody>
                                </table>
                            </div>
                            <code>0px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-table">
                                <table className="all-borders" style={{borderCollapse: "separate", borderSpacing: "2px"}}>


                                <tbody>
                                                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>


                                </tbody>
                                </table>
                            </div>
                            <code>2px;</code>
                        </div>
                    </div>
                    <div className="row">
                        <div className="codeblock">
                            <div className="ex-table">
                                <table className="all-borders" style={{borderCollapse: "separate", borderSpacing: "4px"}}>


                                <tbody>
                                                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>


                                </tbody>
                                </table>
                            </div>
                            <code>4px;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-table">
                                <table className="all-borders" style={{borderCollapse: "separate", borderSpacing: "8px"}}>


                                <tbody>
                                                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>
                                    <tr>
                                        <td></td>
                                        <td></td>
                                    </tr>


                                </tbody>
                                </table>
                            </div>
                            <code>8px;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">caption-side:</h2>
                <div className="row">
                    <div className=" codeblock">
                        <div className="ex-caption">
                            <table className="all-borders">
                                <caption style={{captionSide: "top"}}>A caption</caption>
                                <caption style={{captionSide: "bottom", visibility: "hidden"}}>empty</caption>


                            <tbody>
                                                            <tr>
                                    <td></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td></td>
                                    <td></td>
                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>top;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-caption">
                            <table className="all-borders">
                                <caption style={{captionSide: "bottom"}}>A caption</caption>


                            <tbody>
                                                            <tr>
                                    <td></td>
                                    <td></td>
                                </tr>
                                <tr>
                                    <td></td>
                                    <td></td>
                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>bottom;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-6" id="css-table-vertical-align">
                <h2 className="code">vertical-align:</h2>
                <div className="ex-vertical-align">
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>

                            <tbody>
                                                                <tr>
                                                                    <td className="ex-vertical-align-cell" style={{verticalAlign: "top"}}>abc</td>

                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>top;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>

                            <tbody>
                                                                <tr>
                                                                    <td className="ex-vertical-align-cell" style={{verticalAlign: "middle"}}>abc</td>

                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>middle;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>

                            <tbody>
                                                                <tr>
                                                                    <td className="ex-vertical-align-cell" style={{verticalAlign: "bottom"}}>bottom</td>

                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>bottom;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-table">
                            <table>

                            <tbody>
                                                                <tr>
                                                                    <td className="ex-vertical-align-cell" style={{verticalAlign: "baseline"}}>
                                    ab
                                    <span style={{fontSize: "36px"}}>cd</span>
                                </td>

                                </tr>

                            </tbody>
                                                        </table>
                        </div>
                        <code>baseline;</code>
                    </div>
                </div>
            </div>
        </section>
        {/* End section Table Display */}

        <section id="css-borders">
            <h2>Borders and Shadows</h2>
            <div className="snippet span-5">
                <h2 className="code">border:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box bigger" style={{border: "none"}}></div>
                            <code>none;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger" style={{border: "2px solid black"}}></div>
                            <code>2px solid black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger" style={{border: "2px dotted black"}}></div>
                            <code>2px dotted black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger" style={{border: "2px dashed black"}}></div>
                            <code>2px dashed black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{border: "8px double black"}}></div>
                            <code>8px double black;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{border: "8px groove lightgray"}}></div>
                            <code>8px groove lightgray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{border: "8px ridge lightgray"}}></div>
                            <code>8px ridge lightgray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{border: "8px inset lightgray"}}></div>
                            <code>8px inset lightgray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{border: "8px outset lightgray"}}></div>
                            <code>8px outset lightgray;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Border sides</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box ex-border-side single" style={{borderTop: "3px solid black"}}></div>
                            <code>border-top: 3px solid black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side single" style={{borderRight: "3px solid black"}}></div>
                            <code>border-right: 3px solid black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side single" style={{borderBottom: "3px solid black"}}></div>
                            <code>border-bottom: 3px solid black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side single" style={{borderLeft: "3px solid black"}}></div>
                            <code>border-left: 3px solid black;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box ex-border-side" style={{borderTop: "0"}}></div>
                            <code>border-top: 0;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side" style={{borderRight: "0"}}></div>
                            <code>border-right: 0;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side" style={{borderBottom: "0"}}></div>
                            <code>border-bottom: 0;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box ex-border-side" style={{borderLeft: "0"}}></div>
                            <code>border-left: 0;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">border-width:</h2>
                <div className="codeblock">
                    <div className="box bigger ex-border-width" style={{borderWidth: "1px"}}></div>
                    <code>1px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-width" style={{borderWidth: "2px"}}></div>
                    <code>2px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-width" style={{borderWidth: "3px"}}></div>
                    <code>3px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-width" style={{borderWidth: "4px"}}></div>
                    <code>4px;</code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">border-radius:</h2>
                <div className="codeblock">
                    <div className="box bigger ex-border-radius" style={{borderRadius: "4px"}}></div>
                    <code>4px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-radius" style={{borderRadius: "8px"}}></div>
                    <code>8px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-radius" style={{borderRadius: "0px 16px"}}></div>
                    <code>0px 16px;</code>
                </div>
                <div className="codeblock">
                    <div className="box bigger ex-border-radius" style={{borderRadius: "100%"}}></div>
                    <code>100%;</code>
                </div>
            </div>
            <div className="snippet span-4">
                <h2 className="code">box-shadow:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "-10px -10px gray"}}></div>
                            <code>-10px -10px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "-5px -5px gray"}}></div>
                            <code>-5px -5px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "-5px 5px gray"}}></div>
                            <code>-5px 5px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "-10px 10px gray"}}></div>
                            <code>-10px 10px gray;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px -10px gray"}}></div>
                            <code>10px -10px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "5px -5px gray"}}></div>
                            <code>5px -5px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "5px 5px gray"}}></div>
                            <code>5px 5px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px 10px gray"}}></div>
                            <code>10px 10px gray;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2 className="code">box-shadow:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px 10px gray"}}></div>
                            <code>10px 10px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px 10px 5px gray"}}></div>
                            <code>10px 10px 5px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px 10px 10px gray"}}></div>
                            <code>10px 10px 10px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "10px 10px 20px gray"}}></div>
                            <code>10px 10px 20px gray;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "0 0 20px 2px black"}}></div>
                            <code>0 0 20px 2px black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "0 0 20px 10px white"}}></div>
                            <code>0 0 20px 10px white;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "inset 0 0 10px 8px gray"}}></div>
                            <code>inset 0 0 10px 8px gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box bigger ex-box-shadow" style={{boxShadow: "0 0 20px 5px white, 10px 10px 20px gray"}}></div>
                            <code>0 0 20px 5px white,<br />10px 10px 20px gray;</code>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Section Borders */}

        <section id="css-colors">
            <h2>Colors</h2>
            <div className="snippet span-7">
                <h2 className="code">color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{color: "white"}}>A</div>
                            <code>white;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "black"}}>A</div>
                            <code>black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "gray"}}>A</div>
                            <code>gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "red"}}>A</div>
                            <code>red;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "green"}}>A</div>
                            <code>green;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "blue"}}>A</div>
                            <code>blue;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{color: "#fff"}}>A</div>
                            <code>#fff;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#000"}}>A</div>
                            <code>#000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#808080"}}>A</div>
                            <code>#808080;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#f00"}}>A</div>
                            <code>#f00;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#008000"}}>A</div>
                            <code>#008000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#00f"}}>A</div>
                            <code>#00f;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{color: "rgb(255, 255, 255)"}}>A</div>
                            <code>rgb(255, 255, 255);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "rgb(0, 0, 0)"}}>A</div>
                            <code>rgb(0, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "rgb(128, 128, 128)"}}>A</div>
                            <code>rgb(128, 128, 128);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "rgb(255, 0, 0)"}}>A</div>
                            <code>rgb(255, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "rgb(0, 128, 0)"}}>A</div>
                            <code>rgb(0, 128, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "rgb(0, 0, 255)"}}>A</div>
                            <code>rgb(0, 0, 255);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{color: "hsl(0, 0%, 100%)"}}>A</div>
                            <code>hsl(0, 0%, 100%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "hsl(0, 0%, 0%)"}}>A</div>
                            <code>hsl(0, 0%, 0%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "hsl(0, 0%, 50%)"}}>A</div>
                            <code>hsl(0, 0%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "hsl(0, 100%, 50%)"}}>A</div>
                            <code>hsl(0, 100%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "hsl(120, 100%, 25%)"}}>A</div>
                            <code>hsl(120, 100%, 25%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "hsl(240, 100%, 50%)"}}>A</div>
                            <code>hsl(240, 100%, 50%);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#000"}}>A</div>
                            <code>#000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#222"}}>A</div>
                            <code>#222;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#555"}}>A</div>
                            <code>#555;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#777"}}>A</div>
                            <code>#777;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#999"}}>A</div>
                            <code>#999;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#bbb"}}>A</div>
                            <code>#bbb;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#ccc"}}>A</div>
                            <code>#ccc;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box placeholder" style={{color: "#eee"}}>A</div>
                            <code>#eee;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-7">
                <h2 className="code">background-color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "white", color: "black"}}></div>
                            <code>white;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "black"}}></div>
                            <code>black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "gray"}}></div>
                            <code>gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "red"}}></div>
                            <code>red;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "green"}}></div>
                            <code>green;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "blue"}}></div>
                            <code>blue;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#fff", color: "black"}}></div>
                            <code>#fff;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#000"}}></div>
                            <code>#000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#808080"}}></div>
                            <code>#808080;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#f00"}}></div>
                            <code>#f00;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#008000"}}></div>
                            <code>#008000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#00f"}}></div>
                            <code>#00f;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(255, 255, 255)", color: "black"}}></div>
                            <code>rgb(255, 255, 255);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(0, 0, 0)"}}></div>
                            <code>rgb(0, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(128, 128, 128)"}}></div>
                            <code>rgb(128, 128, 128);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(255, 0, 0)"}}></div>
                            <code>rgb(255, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(0, 128, 0)"}}></div>
                            <code>rgb(0, 128, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgb(0, 0, 255)"}}></div>
                            <code>rgb(0, 0, 255);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(0, 0%, 100%)", color: "black"}}></div>
                            <code>hsl(0, 0%, 100%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(0, 0%, 0%)"}}></div>
                            <code>hsl(0, 0%, 0%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(0, 0%, 50%)"}}></div>
                            <code>hsl(0, 0%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(0, 100%, 50%)"}}></div>
                            <code>hsl(0, 0%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(120, 100%, 25%)"}}></div>
                            <code>hsl(120, 100%, 25%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsl(240, 100%, 50%)"}}></div>
                            <code>hsl(240, 100%, 50%);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">background-color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#000"}}></div>
                            <code>#000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#222"}}></div>
                            <code>#222;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#555"}}></div>
                            <code>#555;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#777"}}></div>
                            <code>#777;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#999"}}></div>
                            <code>#999;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#bbb"}}></div>
                            <code>#bbb;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#ccc"}}></div>
                            <code>#ccc;</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "#eee"}}></div>
                            <code>#eee;</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-rows-2 span-5">
                <h2 className="code">background-color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.1)"}}></div>
                            <code>rgba(255, 0, 0, 0.1);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.2)"}}></div>
                            <code>rgba(255, 0, 0, 0.2);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.3)"}}></div>
                            <code>rgba(255, 0, 0, 0.3);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.5)"}}></div>
                            <code>rgba(255, 0, 0, 0.5);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.7)"}}></div>
                            <code>rgba(255, 0, 0, 0.7);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "rgba(255, 0, 0, 0.9)"}}></div>
                            <code>rgba(255, 0, 0, 0.9);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.1)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.1);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.2)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.2);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.3)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.3);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.5)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.5);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.7)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.7);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box" style={{backgroundColor: "hsla(0, 100%, 50%, 0.9)"}}></div>
                            <code>hsla(0, 100%, 50%, 0.9);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-2">
                <h2 className="code">background-image:</h2>
                <div className="codeblock">
                    <div className="box biggest ex-background-image" style={{backgroundImage: "url(/github.svg)"}}></div>
                    <code>url(...);</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2 className="code">background-image: linear-gradient</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to bottom, black, #ccc)"}}></div>
                            <code>(to bottom, black, #ccc);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to bottom, blue, black)"}}></div>
                            <code>(to bottom, blue, black);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to bottom, green, black)"}}></div>
                            <code>(to bottom, green, black);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to bottom, red, black)"}}></div>
                            <code>(to bottom, red, black);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to right bottom, red, black)"}}></div>
                            <code>(to right bottom, red, black);</code>
                        </div>
                        <div className="codeblock">
                            <div className="box biggest ex-background-image" style={{backgroundImage: "linear-gradient(to left bottom, red, black)"}}></div>
                            <code>(to left bottom, red, black);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-7">
                <h2 className="code">border-color:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-border light" style={{borderColor: "white", color: "black"}}></div>
                            <code>white;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "black"}}></div>
                            <code>black;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "gray"}}></div>
                            <code>gray;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "red"}}></div>
                            <code>red;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "green"}}></div>
                            <code>green;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "blue"}}></div>
                            <code>blue;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-border light" style={{borderColor: "#fff", color: "black"}}></div>
                            <code>#fff;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "#000"}}></div>
                            <code>#000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "#808080"}}></div>
                            <code>#808080;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "#f00"}}></div>
                            <code>#f00;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "#008000"}}></div>
                            <code>#008000;</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "#00f"}}></div>
                            <code>#00f;</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-border light" style={{borderColor: "rgb(255, 255, 255)", color: "black"}}></div>
                            <code>rgb(255, 255, 255);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "rgb(0, 0, 0)"}}></div>
                            <code>rgb(0, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "rgb(128, 128, 128)"}}></div>
                            <code>rgb(128, 128, 128);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "rgb(255, 0, 0)"}}></div>
                            <code>rgb(255, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "rgb(0, 128, 0)"}}></div>
                            <code>rgb(0, 128, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "rgb(0, 0, 255)"}}></div>
                            <code>rgb(0, 0, 255);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-border light" style={{borderColor: "hsl(0, 0%, 100%)", color: "black"}}></div>
                            <code>hsl(0, 0%, 100%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "hsl(0, 0%, 0%)"}}></div>
                            <code>hsl(0, 0%, 0%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "hsl(0, 0%, 50%)"}}></div>
                            <code>hsl(0, 0%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "hsl(0, 100%, 50%)"}}></div>
                            <code>hsl(0, 0%, 50%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "hsl(120, 100%, 25%)"}}></div>
                            <code>hsl(120, 100%, 25%);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-border dark" style={{borderColor: "hsl(240, 100%, 50%)"}}></div>
                            <code>hsl(240, 100%, 50%);</code>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        {/* Section Colors */}
        <section>
            <h2>Transforms</h2>
            <div className="snippet span-4" id="transform-rotate">
                <h2 className="code">transform: rotate</h2>
                <table>


                <tbody>
                                    <tr>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(-45deg)"}}>&uarr;</div>
                                </div>
                                <code>(-45deg);</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(0)"}}>&uarr;</div>
                                </div>
                                <code>(0);</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(45deg)"}}>&uarr;</div>
                                </div>
                                <code>(45deg);</code>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(-90deg)"}}>&uarr;</div>
                                </div>
                                <code>(-90deg);</code>
                            </div>
                        </td>
                        <td></td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(90deg)"}}>&uarr;</div>
                                </div>
                                <code>(90deg);</code>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(-135deg)"}}>&uarr;</div>
                                </div>
                                <code>(-135deg);</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(180deg)"}}>&uarr;</div>
                                </div>
                                <code>(180deg);</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box bigger transform" style={{transform: "rotate(135deg)"}}>&uarr;</div>
                                </div>
                                <code>(135deg);</code>
                            </div>
                        </td>
                    </tr>


                </tbody>
                </table>
            </div>
            <div className="snippet span-5">
                <h2 className="code">transform:</h2>
                <div className="column">
                    <div className="columns">
                        <div className="column">
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotateX(45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotateX(45deg);</code>
                            </div>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotateY(45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotateY(45deg);</code>
                            </div>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotateZ(45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotateZ(45deg);</code>
                            </div>
                        </div>
                        <div className="column">
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotate3d(1, 0, 0, 45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotate3d(1, 0, 0, 45deg);</code>
                            </div>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotate3d(0, 1, 0, 45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotate3d(0, 1, 0, 45deg);</code>
                            </div>
                            <div className="codeblock">
                                <div className="ex-transform">
                                    <div className="box biggest transform" style={{transform: "rotate3d(0, 0, 1, 45deg)"}}>&uarr;</div>
                                </div>
                                <code>rotate3d(0, 0, 1, 45deg);</code>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet span-7">
                <h2 className="code">transform:</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scaleX(0.5)"}}>&uarr;</div>
                            </div>
                            <code>scaleX(0.5);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scaleY(0.5)"}}>&uarr;</div>
                            </div>
                            <code>scaleY(0.5);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "translateZ(20px)"}}>&uarr;</div>
                            </div>
                            <code>translateZ(20px);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scale(0.5, 1)"}}>&uarr;</div>
                            </div>
                            <code>scale(0.5, 1);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scale(1, 0.5)"}}>&uarr;</div>
                            </div>
                            <code>scale(1, 0.5);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scaleZ(2) translateZ(10px)"}}>&uarr;</div>
                            </div>
                            <code>scaleZ(2)<br />translateZ(10px);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scale3d(0.5, 1, 1)"}}>&uarr;</div>
                            </div>
                            <code>scale3d(0.5, 1, 1);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scale3d(1, 0.5, 1)"}}>&uarr;</div>
                            </div>
                            <code>scale3d(1, 0.5, 1);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-transform">
                                <div className="box biggest transform" style={{transform: "scale3d(1,1,2) translateZ(10px)"}}>&uarr;</div>
                            </div>
                            <code>scale3d(1, 1, 2)<br />translateZ(10px);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">transform: skew</h2>
                <div className="codeblock">
                    <div className="ex-transform tb-border">
                        <div className="box bigger transform" style={{transform: "skew(20deg, 0deg)"}}>&uarr;</div>
                    </div>
                    <code>(20deg, 0deg);</code>
                </div>
                <div className="codeblock">
                    <div className="ex-transform tb-border">
                        <div className="box bigger transform" style={{transform: "skew(-20deg, 0deg)"}}>&uarr;</div>
                    </div>
                    <code>(-20deg, 0deg);</code>
                </div>
                <div className="codeblock">
                    <div className="ex-transform lr-border">
                        <div className="box bigger transform" style={{transform: "skew(0deg, 20deg)"}}>&uarr;</div>
                    </div>
                    <code>(0deg, 20deg);</code>
                </div>
                <div className="codeblock">
                    <div className="ex-transform lr-border">
                        <div className="box bigger transform" style={{transform: "skew(0deg, -20deg)", marginBottom: "10px"}}>&uarr;</div>
                    </div>
                    <code>(0deg, -20deg);</code>
                </div>
            </div>
            <div className="snippet span-7">
                <h2 className="code">transform: translate</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateX(0)"}}></div>
                            </div>
                            <code>translateX(0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateX(25px)"}}></div>
                            </div>
                            <code>translateX(25px);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateY(25px)"}}></div>
                            </div>
                            <code>translateY(25px);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateX(25px) translateY(25px)"}}></div>
                            </div>
                            <code>translateX(25px)<br />translateY(25px);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate(0, 0)"}}></div>
                            </div>
                            <code>translate(0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate(25px, 0)"}}></div>
                            </div>
                            <code>translate(25px, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate(0, 25px)"}}></div>
                            </div>
                            <code>translate(0, 25px);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate(25px, 25px)"}}></div>
                            </div>
                            <code>translate(25px, 25px);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(0, 0, 0)"}}></div>
                            </div>
                            <code>translate3d(0, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(25px, 0, 0)"}}></div>
                            </div>
                            <code>translate3d(25px, 0, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(0, 25px, 0)"}}></div>
                            </div>
                            <code>translate3d(0, 25px, 0);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(25px, 25px, 0)"}}></div>
                            </div>
                            <code>translate3d(25px, 25px, 0);<br /> </code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">transform: translate</h2>
                <div className="columns">
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateZ(-25px)"}}></div>
                            </div>
                            <code>translateZ(-25px);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translateZ(25px)"}}></div>
                            </div>
                            <code>translateZ(25px);</code>
                        </div>
                    </div>
                    <div className="column">
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(0, 0, -25px)"}}></div>
                            </div>
                            <code>translate3d(0, 0, -25px);</code>
                        </div>
                        <div className="codeblock">
                            <div className="ex-translate">
                                <div className="box" style={{transform: "translate3d(0, 0, 25px)"}}></div>
                            </div>
                            <code>translate3d(0, 0, 25px);</code>
                        </div>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2 className="code">perspective:</h2>
                <div className="perspective">
                    <div className="codeblock">
                        <div className="ex-perspective cube right-top" style={{perspective: "1000px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>1000px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube right-top" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>400px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube right-top" style={{perspective: "300px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>300px;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube right-top" style={{perspective: "200px", marginBottom: "-15px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>200px;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-3">
                <h2 className="code">perspective-origin:</h2>
                <div className="callout">
                    <div className="codeblock">
                        <div className="ex-perspective cube center" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>50% 50%;</code>
                    </div>
                </div>
                <div className="perspective">
                    <div className="codeblock">
                        <div className="ex-perspective cube right-bottom" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>300% 200%;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube left-bottom" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>-300% 200%;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube right-top" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>300% -200%;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-perspective cube left-top" style={{perspective: "400px"}}>
                            <div className="face front">F</div>
                            <div className="face top">T</div>
                            <div className="face right">R</div>
                            <div className="face left">L</div>
                            <div className="face bottom">B</div>
                            <div className="face back">K</div>
                        </div>
                        <code>-300% -200%;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2 className="code">transform-origin:</h2>
                <table className="transform-origin">
                    <caption>
                        <code>transform-origin:</code>
                    </caption>

                <tbody>
                                    <tr>
                        <th>
                            <code>rotateY(60deg);</code>
                        </th>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y" style={{transformOrigin: "50%"}}>&uarr;</div>
                                </div>
                                <code>50%;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y" style={{transformOrigin: "left"}}>&uarr;</div>
                                </div>
                                <code>left;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y" style={{transformOrigin: "right"}}>&uarr;</div>
                                </div>
                                <code>right;</code>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th>
                            <code>rotateY(-60deg);</code>
                        </th>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y2" style={{transformOrigin: "50%"}}>&uarr;</div>
                                </div>
                                <code>50%;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y2" style={{transformOrigin: "left"}}>&uarr;</div>
                                </div>
                                <code>left;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-y2" style={{transformOrigin: "right"}}>&uarr;</div>
                                </div>
                                <code>right;</code>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th>
                            <code>rotateX(60deg);</code>
                        </th>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x" style={{transformOrigin: "50%"}}>&uarr;</div>
                                </div>
                                <code>50%;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x" style={{transformOrigin: "top"}}>&uarr;</div>
                                </div>
                                <code>top;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x" style={{transformOrigin: "bottom"}}>&uarr;</div>
                                </div>
                                <code>bottom;</code>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <th>
                            <code>rotateX(-60deg);</code>
                        </th>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x2" style={{transformOrigin: "50%"}}>&uarr;</div>
                                </div>
                                <code>50%;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x2" style={{transformOrigin: "top"}}>&uarr;</div>
                                </div>
                                <code>top;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-x2" style={{transformOrigin: "bottom"}}>&uarr;</div>
                                </div>
                                <code>bottom;</code>
                            </div>
                        </td>
                    </tr>


                </tbody>
                </table>
                <table className="transform-origin">


                <tbody>
                                    <tr>
                        <th>
                            <code>rotateZ(45deg);</code>
                        </th>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-z" style={{transformOrigin: "50%"}}>&uarr;</div>
                                </div>
                                <code>50%;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin" style={{marginLeft: "20px"}}>
                                    <div className="door rotate-z" style={{transformOrigin: "top left"}}>&uarr;</div>
                                </div>
                                <code>top left;</code>
                            </div>
                        </td>
                        <td>
                            <div className="codeblock">
                                <div className="ex-transform-origin">
                                    <div className="door rotate-z" style={{transformOrigin: "bottom right"}}>&uarr;</div>
                                </div>
                                <code>bottom right;</code>
                            </div>
                        </td>
                    </tr>


                </tbody>
                </table>
            </div>
        </section>

        <section id="css-responsive">
            <h2>Responsive design</h2>
            <div className="snippet">
                <h2>Media queries</h2>
                <div className="codeblock">
                    <div className="ex-css-element">
                        Observe nav bar when reducing screen width
                    </div>
                    <code>@media(max-width: 600px) {"{"}</code>
                    <code>    element {"{"}</code>
                    <code>        display: none;</code>
                    <code>    {"}"}</code>
                    <code>{"}"}</code>
                </div>
            </div>
        </section>
    </section>
    </>
  );
}