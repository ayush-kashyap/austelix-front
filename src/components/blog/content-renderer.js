/** Article HTML from the CMS, styled by the .ax-prose rules in globals.css. */
function ContentRenderer({ content }) {
  // Code blocks scroll sideways, so they need to be reachable by keyboard
  const html = (content ?? "").replace(/<pre(?=[\s>])(?![^>]*\btabindex)/gi, '<pre tabindex="0"');

  return <div className="ax-prose" dangerouslySetInnerHTML={{ __html: html }} />;
}

export default ContentRenderer;
