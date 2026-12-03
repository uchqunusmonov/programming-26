import React from "react"
import { normalizeExerciseId } from "../../util/strings"

const H6 = ({ children, id: pluginId }) => {
  let text = "unknown heading"
  try {
    text = children.find((o) => typeof o === "string") || "unknown heading"
  } catch (e) {}
  const id = `${normalizeExerciseId(text)}`
  return (
    <h6 className="material-header" id={id}>
      {pluginId && pluginId !== id && <span id={pluginId} />}
      {children}
    </h6>
  )
}

export default H6
