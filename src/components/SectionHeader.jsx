const SectionHeader = ({ tag, title, desc }) => (
    <div className="section-header">
        <div className="section-tag">{tag}</div>
        <h2 dangerouslySetInnerHTML={{ __html: title }} />
        {desc ? <p className="section-desc">{desc}</p> : null}
    </div>
)

export default SectionHeader
