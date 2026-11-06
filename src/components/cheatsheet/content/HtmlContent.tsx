export default function HtmlContent() {
  return (
    <>
    <section id="html">
        {/* The page title lives in the DevCheet doc header (app/html/page.tsx). */}
        <section id="html-templates">
            <h2>Templates</h2>
            <div className="snippet span-7">
                <h2>HTML Document</h2>
                <div className="codeblock">
                    <code>&lt;!DOCTYPE html&gt;</code>
                    <code>&lt;html&gt;</code>
                    <code>&lt;head&gt;</code>
                    <code>  &lt;title&gt;Title&lt;/title&gt;</code>
                    <code>  &lt;link href=&quot;style.css&quot; type=&quot;text/css&quot; rel=&quot;stylesheet&quot;&gt;</code>
                    <code>  &lt;meta name=&quot;viewport&quot; content=&quot;width=device-width, initial-scale=1.0&quot;&gt;</code>
                    <code>  &lt;meta charSet=&quot;utf-8&quot;&gt;</code>
                    <code>&lt;/head&gt;</code>
                    <code>&lt;body&gt;</code>
                    <code>  ...</code>
                    <code>&lt;/body&gt;</code>
                    <code>&lt;/html&gt;</code>
                </div>
            </div>
        </section>
        <section id="html-elements">
            <h2>Elements</h2>
            <div className="snippet span-rows-2 span-2">
                <h2>Headers</h2>
                <div className="codeblock ex-header">
                    <code><h1>&lt;h1&gt;</h1></code>
                </div>
                <div className="codeblock ex-header">
                    <code><h2>&lt;h2&gt;</h2></code>
                </div>
                <div className="codeblock ex-header">
                    <code><h3>&lt;h3&gt;</h3></code>
                </div>
                <div className="codeblock ex-header">
                    <code><h4>&lt;h4&gt;</h4></code>
                </div>
                <div className="codeblock ex-header">
                    <code><h5>&lt;h5&gt;</h5></code>
                </div>
                <div className="codeblock ex-header">
                    <code><h6>&lt;h6&gt;</h6></code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2>Paragraph</h2>
                <div className="codeblock">
                    <code>&lt;p&gt;content&lt;/p&gt;</code>
                </div>
            </div>
            <div className="snippet span-1">
                <h2>Line break</h2>
                <div className="codeblock">
                    <code>&lt;br&gt;</code>
                </div>
            </div>
            <div className="snippet span-2">
                <h2>Horizontal rule</h2>
                <div className="codeblock">
                    <hr />
                    <code>&lt;hr&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Division</h2>
                <div className="codeblock">
                    <code>&lt;div className=&quot;kind&quot;&gt;</code>
                    <code>    content</code>
                    <code>&lt;/div&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Span</h2>
                <div className="codeblock">
                    <code>&lt;span className=&quot;kind&quot;&gt;</code>
                    <code>    content</code>
                    <code>&lt;/span&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Article</h2>
                <div className="codeblock">
                    <code>&lt;article&gt;</code>
                    <code>  &lt;h2&gt;Header&lt;/h2&gt;</code>
                    <code>  content</code>
                    <code>&lt;/article&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Section</h2>
                <div className="codeblock">
                    <code>&lt;section&gt;</code>
                    <code>  &lt;h2&gt;Header&lt;/h2&gt;</code>
                    <code>  content</code>
                    <code>&lt;/section&gt;</code>
                </div>
            </div>
            <div className="snippet span-5">
                <h2>Figure</h2>
                <div className="codeblock">
                    <code>&lt;figure&gt;</code>
                    <code>  content</code>
                    <code>  &lt;figcaption&gt;Caption&lt;/figcaption&gt;</code>
                    <code>&lt;/figure&gt;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Navigation</h2>
                <div className="codeblock" id="html-elements-nav">
                    <div className="ex-element">
                        See navigation bar at the top.
                    </div>
                    <code>&lt;nav&gt;</code>
                    <code>    &lt;ul&gt;</code>
                    <code>        &lt;li&gt;&lt;a href=&quot;#&quot;&gt;First&lt;/a&gt;&lt;/li&gt;</code>
                    <code>        &lt;li&gt;&lt;a href=&quot;#&quot;&gt;Second&lt;/a&gt;&lt;/li&gt;</code>
                    <code>        &lt;li&gt;&lt;a href=&quot;#&quot;&gt;Third&lt;/a&gt;&lt;/li&gt;</code>
                    <code>    &lt;/ul&gt;</code>
                    <code>&lt;/nav&gt;</code>
                </div>
            </div>
            <div className="snippet span-12">
                <h2>Text</h2>
                <div className="grid col-3">
                    <div className="codeblock">
                        <div className="ex-element">
                            <strong>strong</strong>
                        </div>
                        <code>&lt;strong&gt;strong&lt;/strong&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <em>emphasized</em>
                        </div>
                        <code>&lt;em&gt;emphasized&lt;/em&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <i>semantic</i>
                        </div>
                        <code>&lt;i&gt;semantic&lt;/i&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <s>strikethrough</s>
                        </div>
                        <code>&lt;s&gt;strikethrough&lt;/s&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <abbr title="abbreviation">abbr</abbr>
                        </div>
                        <code>&lt;abbr title=&quot;abbreviation&quot;&gt;abbr&lt;/abbr&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <mark>mark</mark>
                        </div>
                        <code>&lt;mark&gt;mark&lt;/mark&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <u>underline</u>
                        </div>
                        <code>&lt;u&gt;underline&lt;/u&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            x
                            <sup>sup</sup>
                        </div>
                        <code>&lt;sup&gt;sup&lt;/sup&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            x
                            <sub>sub</sub>
                        </div>
                        <code>&lt;sub&gt;sub&lt;/sub&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <q>inline quote</q>
                        </div>
                        <code>&lt;q&gt;inline quote&lt;/q&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <time dateTime="2017-05-18T15:31">May 18</time>
                        </div>
                        <code>&lt;time datetime=&quot;2017-05-18T13:30&quot;&gt;<br />&nbsp;&nbsp;May 18<br />&lt;/time&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <blockquote>block quote</blockquote>
                        </div>
                        <code>&lt;blockquote&gt;block quote&lt;/blockquote&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <dfn>term</dfn> definition
                        </div>
                        <code>&lt;dfn&gt;term&lt;/dfn&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <cite>citation</cite>
                        </div>
                        <code>&lt;cite&gt;citation&lt;/cite&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <data value="42">data</data>
                        </div>
                        <code>&lt;data value=&quot;42&quot;&gt;data&lt;/data&gt;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-5">
                <h2>Code</h2>
                <div className="codeblock">
                    <div className="ex-element">
                        <code>code()</code>
                    </div>
                    <code>&lt;code&gt;code()&lt;/code&gt;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-element">
                        <samp>sample output</samp>
                    </div>
                    <code>&lt;samp&gt;sample output&lt;/samp&gt;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-element">
                        Press
                        <kbd>Ctrl</kbd>+
                        <kbd>S</kbd>
                    </div>
                    <code>&lt;kbd&gt;Ctrl&lt;/kbd&gt;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-element">
                        <var>variable</var>
                    </div>
                    <code>&lt;var&gt;variable&lt;/var&gt;</code>
                </div>
            </div>
            <div className="snippet span-7">
                <h2>Forms</h2>
                <div className="codeblock">
                    <div className="ex-form">
                        <form action="" method="get">
                            <label htmlFor="html-elements-forms-name">Name:</label>
                            <input type="text" id="html-elements-forms-name" name="name" />
                            <input type="submit" value="Save" />
                        </form>
                    </div>
                    <code>&lt;form action=&quot;&quot; method=&quot;get&quot;&gt;</code>
                    <code>  &lt;label htmlFor=&quot;name&quot;&gt;Name:&lt;/label&gt;</code>
                    <code>  &lt;input id=&quot;name&quot; name=&quot;name&quot;&gt;</code>
                    <code>  &lt;input type=&quot;submit&quot; value=&quot;Save&quot;&gt;</code>
                    <code>&lt;/form&gt;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-form">
                        <form action="" method="post">
                            <fieldset>
                                <legend>Title</legend>
                                <label htmlFor="html-elements-forms-field">Label:</label>
                                <input type="text" id="html-elements-forms-field" name="field" />
                                <input type="submit" value="Save" />
                            </fieldset>
                        </form>
                    </div>
                    <code>&lt;form action=&quot;&quot; method=&quot;post&quot;&gt;</code>
                    <code>  &lt;fieldset&gt;</code>
                    <code>    &lt;legend&gt;Title&lt;/legend&gt;</code>
                    <code>    &lt;label htmlFor=&quot;fid&quot;&gt;Label:&lt;/label&gt;</code>
                    <code>    &lt;input id=&quot;fid&quot; name=&quot;field&quot;&gt;</code>
                    <code>    &lt;input type=&quot;submit&quot; value=&quot;Save&quot;&gt;</code>
                    <code>  &lt;/fieldset&gt;</code>
                    <code>&lt;/form&gt;</code>
                </div>
            </div>
            <div className="snippet span-9" id="html-ui-elements">
                <h2>UI elements</h2>
                <div className="grid col-3">
                    <div className="codeblock">
                        <div className="ex-element">
                            <button>button</button>
                        </div>
                        <code>&lt;button&gt;button&lt;/button&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <meter value="0.6"></meter>
                        </div>
                        <code>&lt;meter value=&quot;0.6&quot;&gt;</code>
                    </div>
                    <div className="codeblock span-rows-2">
                        <div className="ex-element">
                            <select>
                                <option>Value 1</option>
                                <option>Value 2</option>
                                <option>Value 3</option>
                            </select>
                        </div>
                        <code>&lt;select&gt;</code>
                        <code>  &lt;option&gt;Value 1&lt;/option&gt; </code>
                        <code>  &lt;option&gt;Value 2&lt;/option&gt;</code>
                        <code>  &lt;option&gt;Value 3&lt;/option&gt;</code>
                        <code>&lt;/select&gt;</code>
                    </div>
                    <div className="codeblock span-rows-2">
                        <div className="ex-element">
                            <select>
                                <optgroup label="Group 1">
                                    <option>Value 1</option>
                                    <option>Value 2</option>
                                </optgroup>
                                <optgroup label="Group 2">
                                    <option>Value 3</option>
                                    <option>Value 4</option>
                                </optgroup>
                            </select>
                        </div>
                        <code>&lt;select&gt;</code>
                        <code>  &lt;optgroup label=&quot;Group 1&quot;&gt;</code>
                        <code>    &lt;option&gt;Value 1&lt;/option&gt;</code>
                        <code>    &lt;option&gt;Value 2&lt;/option&gt;</code>
                        <code>  &lt;/optgroup&gt;</code>
                        <code>  &lt;optgroup label=&quot;Group 2&quot;&gt;</code>
                        <code>    &lt;option&gt;Value 3&lt;/option&gt;</code>
                        <code>    &lt;option&gt;Value 4&lt;/option&gt;</code>
                        <code>  &lt;/optgroup&gt;</code>
                        <code>&lt;/select&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <progress value="0.6"></progress>
                        </div>
                        <code>&lt;progress value=&quot;0.6&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <textarea rows={3} cols={30} defaultValue="content" />
                        </div>
                        <code>&lt;textarea&gt;content&lt;/textarea&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <details>
                                <summary>Summary</summary>
                                <p>The gory details.</p>
                            </details>
                        </div>
                        <code>&lt;details&gt;</code>
                        <code>  &lt;summary&gt;Summary&lt;/summary&gt;</code>
                        <code>  &lt;p&gt;The gory details.&lt;/p&gt;</code>
                        <code>&lt;/details&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <label>label
                                <input placeholder="labelled ui element" />
                            </label>
                        </div>
                        <code>&lt;label&gt;label &lt;input&gt;&lt;/label&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <label>label
                                <input placeholder="labelled ui element" />
                            </label>
                        </div>
                        <code>&lt;label htmlFor=&quot;name&quot;&gt;label&lt;/label&gt;</code>
                        <code>&lt;input id=&quot;name&quot;&gt;</code>
                    </div>
                </div>
            </div>
            <div className="snippet span-12">
                <h2>Input types</h2>
                <div className="grid col-4">
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="button" value="ok" />
                        </div>
                        <code>&lt;input type=&quot;button&quot; value=&quot;ok&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="checkbox" defaultChecked />
                        </div>
                        <code>&lt;input type=&quot;checkbox&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="color" />
                        </div>
                        <code>&lt;input type=&quot;color&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="date" />
                        </div>
                        <code>&lt;input type=&quot;date&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="datetime-local" />
                        </div>
                        <code>&lt;input type=&quot;datetime-local&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="email" placeholder="andy@example.com" />
                        </div>
                        <code>&lt;input type=&quot;email&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="file" />
                        </div>
                        <code>&lt;input type=&quot;file&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="month" />
                        </div>
                        <code>&lt;input type=&quot;month&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="number" placeholder="123" />
                        </div>
                        <code>&lt;input type=&quot;number&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="password" defaultValue="password" />
                        </div>
                        <code>&lt;input type=&quot;password&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="radio" defaultChecked />
                        </div>
                        <code>&lt;input type=&quot;radio&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="range" defaultValue="75" />
                        </div>
                        <code>&lt;input type=&quot;range&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="reset" />
                        </div>
                        <code>&lt;input type=&quot;reset&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="search" placeholder="search term" />
                        </div>
                        <code>&lt;input type=&quot;search&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="submit" />
                        </div>
                        <code>&lt;input type=&quot;submit&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="tel" placeholder="415-123-4567" />
                        </div>
                        <code>&lt;input type=&quot;tel&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="text" placeholder="input" />
                        </div>
                        <code>&lt;input type=&quot;text&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="hidden" />
                        </div>
                        <code>&lt;input type=&quot;hidden&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="time" />
                        </div>
                        <code>&lt;input type=&quot;time&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="url" placeholder="https://www.google.com" />
                        </div>
                        <code>&lt;input type=&quot;url&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="week" />
                        </div>
                        <code>&lt;input type=&quot;week&quot;&gt;</code>
                    </div>
                    <div className="codeblock">
                        <div className="ex-element">
                            <input type="image" src="https://www.w3schools.com/html/html5.gif" width="50px" />
                        </div>
                        <code>&lt;input type=&quot;image&quot;&gt;</code>
                    </div>
                </div>
            </div>
        </section>
        <section id="html-links">
            <h2>Links</h2>
            <div className="snippet span-4">
                <h2>Link</h2>
                <div className="codeblock">
                    <code>&lt;a href=&quot;URL&quot;&gt;open link&lt;/a&gt;</code>
                </div>
            </div>
            <div className="snippet span-8">
                <h2>Link in new tab</h2>
                <div className="codeblock">
                    <code>&lt;a href=&quot;URL&quot; target=&quot;_blank&quot; rel=&quot;noopener noreferrer&quot;&gt;open link in new tab&lt;/a&gt;</code>
                </div>
            </div>
        </section>
        <section id="html-images">
            <h2>Images</h2>
            <div className="snippet">
                <h2>Image</h2>
                <div className="codeblock">
                    <code>&lt;img src=&quot;URL&quot;&gt;</code>
                </div>
            </div>
            <div className="snippet span-6">
                <h2>Image with description</h2>
                <div className="codeblock">
                    <code>&lt;img src=&quot;URL&quot; alt=&quot;image description&quot;&gt;</code>
                </div>
            </div>
        </section>
        <section id="html-lists">
            <h2>Lists</h2>
            <div className="snippet">
                <h2>Unordered list</h2>
                <div className="codeblock">
                    <code>&lt;ul&gt;</code>
                    <code>    &lt;li&gt;Item 1&lt;/li&gt;</code>
                    <code>    &lt;li&gt;Item 2&lt;/li&gt;</code>
                    <code>&lt;/ul&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Ordered list</h2>
                <div className="codeblock">
                    <code>&lt;ol&gt;</code>
                    <code>    &lt;li&gt;Item 1&lt;/li&gt;</code>
                    <code>    &lt;li&gt;Item 2&lt;/li&gt;</code>
                    <code>&lt;/ol&gt;</code>
                </div>
            </div>
            <div className="snippet span-4">
                <h2>Description list</h2>
                <div className="codeblock">
                    <code>&lt;dl&gt;</code>
                    <code>    &lt;dt&gt;Term&lt;/dt&gt;</code>
                    <code>    &lt;dd&gt;Definition&lt;/dd&gt;</code>
                    <code>&lt;/dl&gt;</code>
                </div>
            </div>
        </section>
        <section id="html-comments">
            <h2>Comments</h2>
            <div className="snippet">
                <h2>Comments</h2>
                <div className="codeblock">
                    <code>&lt;!-- comment --&gt;</code>
                </div>
            </div>
        </section>
        <section id="html-tables">
            <h2>Tables</h2>
            <div className="snippet">
                <h2>Basic table</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table>


                        <tbody>
                                                    <tr>
                                <td>data</td>
                            </tr>


                        </tbody>
                        </table>
                    </div>
                    <code>&lt;table&gt;&#10;    &lt;tr&gt;&#10;        &lt;td&gt;data&lt;/td&gt;&#10;    &lt;/tr&gt;&#10;&lt;/table&gt;</code>
                </div>
            </div>
            <div className="snippet span-6 span-rows-2">
                <h2>Full Table</h2>
                <div className="codeblock">
                    <div className="ex-full-table-elements">
                        <table className="ex-full-table">
                            <caption>caption</caption>
                            <thead>

                                                        <tr>
                                    <th>name</th>
                                    <th>number</th>
                                </tr>
                            </thead>
                            <tfoot>
                                <tr>
                                    <td>Footer</td>
                                    <td>Total</td>
                                </tr>
                            </tfoot>
                            
                            <tbody>
                                <tr>
                                    <th>Andy</th>
                                    <td>42</td>
                                </tr>
                                <tr>
                                    <th>Kevin</th>
                                    <td>1024</td>
                                </tr>
                            </tbody>
                            

                                                </table>
                        <code>&lt;table&gt;&#10;    &lt;caption&gt;caption&lt;/caption&gt;&#10;    &lt;thead&gt;&#10;        &lt;tr&gt;&#10;            &lt;th&gt;col-header&lt;/th&gt;&#10;            &lt;th&gt;col-header&lt;/th&gt;&#10;        &lt;/tr&gt;&#10;    &lt;/thead&gt;&#10;    &lt;tfoot&gt;&#10;        &lt;tr&gt;&#10;            &lt;td&gt;footer&lt;/td&gt;&#10;            &lt;td&gt;footer&lt;/td&gt;&#10;        &lt;/tr&gt;&#10;    &lt;/tfoot&gt;&#10;    &lt;tbody&gt;&#10;        &lt;tr&gt;&#10;            &lt;th&gt;row-header&lt;/th&gt;&#10;            &lt;td&gt;data&lt;/td&gt;&#10;        &lt;/tr&gt;&#10;    &lt;/tbody&gt;&#10;&lt;/table&gt;&#10;</code>
                    </div>
                </div>
            </div>
            <div className="snippet">
                <h2>Span columns</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="ex-full-table">
                            <thead>

                                                        <tr>
                                    <th>name</th>
                                    <th>number</th>
                                </tr>
                            </thead>
                            
                            <tbody>
                                <tr>
                                    <td>Andy</td>
                                    <td>42</td>
                                </tr>
                                <tr>
                                    <td colSpan={2}>Kevin</td>
                                </tr>
                            </tbody>
                            

                                                </table>
                    </div>
                    <code>&lt;td colSpan=&quot;2&quot;&gt;Kevin&lt;/td&gt;</code>
                </div>
            </div>
            <div className="snippet">
                <h2>Span rows</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="ex-full-table">
                            <thead>

                                                        <tr>
                                    <th>name</th>
                                    <th>number</th>
                                </tr>
                            </thead>
                            
                            <tbody>
                                <tr>
                                    <td rowSpan={2}>Andy</td>
                                    <td>42</td>
                                </tr>
                                <tr>
                                    <td>1024</td>
                                </tr>
                            </tbody>
                            

                                                </table>
                    </div>
                    <code>&lt;td rowSpan=&quot;2&quot;&gt;Andy&lt;/td&gt;</code>
                </div>
            </div>
            <div className="snippet span-5">
                <h2>Column groups</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="ex-full-table">
                            <colgroup><col style={{backgroundColor: "#bbb"}} /></colgroup>

                        <tbody>
                                                    <tr>
                                <td>Andy</td>
                                <td>42</td>
                            </tr>
                            <tr>
                                <td>Kevin</td>
                                <td>1024</td>
                            </tr>


                        </tbody>
                        </table>
                    </div>
                    <code>&lt;colgroup&gt;&#10;    &lt;col style=&quot;...&quot;&gt;&lt;/col&gt;&#10;&lt;/colgroup&gt;&#10;</code>
                </div>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="ex-full-table">
                            <colgroup><col span={2} style={{backgroundColor: "#bbb"}} /></colgroup>

                        <tbody>
                                                    <tr>
                                <td>Andy</td>
                                <td>42</td>
                            </tr>
                            <tr>
                                <td>Kevin</td>
                                <td>1024</td>
                            </tr>


                        </tbody>
                        </table>
                    </div>
                    <code>&lt;colgroup&gt;&#10;    &lt;col span=&quot;2&quot; style=&quot;...&quot;&gt;&lt;/col&gt;&#10;&lt;/colgroup&gt;&#10;</code>
                </div>
            </div>
            <div className="snippet span-4">
                <h2>Footers</h2>
                <div className="codeblock">
                    <div className="ex-table">
                        <table className="ex-full-table">
                            <thead></thead>
                            <tfoot style={{backgroundColor: "#bbb"}}>

                                                        <tr>
                                    <td>Name</td>
                                    <td>Total</td>
                                </tr>
                            </tfoot>
                            
                            <tbody>
                                <tr>
                                    <td>Andy</td>
                                    <td>42</td>
                                </tr>
                                <tr>
                                    <td>Kevin</td>
                                    <td>1024</td>
                                </tr>
                            </tbody>
                            

                                                </table>
                    </div>
                    <code>&lt;tfoot&gt;&#10;    &lt;tr&gt;&#10;        &lt;td&gt;Name&lt;/td&gt;&#10;        &lt;td&gt;Total&lt;/td&gt;&#10;    &lt;/tr&gt;&#10;&lt;/tfoot&gt;</code>
                </div>
            </div>
        </section>
    </section>
    {/* End section HTML */}
    </>
  );
}