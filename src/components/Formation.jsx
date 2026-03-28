import SectionHeader from './SectionHeader'
import { timeline } from '../data/constants'

const TimelineItem = ({ item }) => (
    <div className="timeline-item reveal">
        <div className="timeline-date">{item.date}</div>
        <div className="timeline-title">{item.title}</div>
        <div className="timeline-org">{item.org}</div>
        <p className="timeline-desc">{item.description}</p>
    </div>
)

const Formation = () => (
    <section id="formation">
        <div className="container">
            <SectionHeader tag="Formation" title="Mon <span>parcours</span>" />
            <div className="timeline">
                {timeline.map((item) => (
                    <TimelineItem key={item.title} item={item} />
                ))}
            </div>
        </div>
    </section>
)

export default Formation
