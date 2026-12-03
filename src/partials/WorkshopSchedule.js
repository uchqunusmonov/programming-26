import React from "react"
import withSimpleErrorBoundary from "../util/withSimpleErrorBoundary"
import CourseSettings from "../../course-settings"

const WorkShopSchedule = ({ slug }) => {
  const language = CourseSettings.language
  return (
    <iframe
      title="Amaliy mashg'ulotlar jadvali"
      src={`https://study.cs.helsinki.fi/pajat/api/v2/${slug}/current?name=false&lang=${language}`}
      width="100%"
      height="528"
      frameBorder="0"
    >
      Brauzeringiz iframe-larni qo'llab-quvvatlamaydi.
    </iframe>
  )
}

export default withSimpleErrorBoundary(WorkShopSchedule)
