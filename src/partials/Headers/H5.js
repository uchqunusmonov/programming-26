import React from "react"
import { normalizeExerciseId } from "../../util/strings"

const H5 = ({ children, id: pluginId }) => {
  let text = "unknown heading"
  try {
    text = children.find((o) => typeof o === "string") || "unknown heading"
  } catch (e) {}
  const id = `${normalizeExerciseId(text)}`
  return (
    <h5 className="material-header" id={id}>
      {pluginId && pluginId !== id && <span id={pluginId} />}
      {children}
    </h5>
  )
}

export default H5
