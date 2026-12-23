type DiagramNode = {
  id: string
  title: string
  detail: string
}

type DiagramGroup = {
  id: string
  title: string
  nodes: readonly DiagramNode[]
}

type DiagramEdge = {
  from: string
  to: string
  label: string
}

export type ProjectDiagram = {
  summary: string
  groups: readonly DiagramGroup[]
  edges: readonly DiagramEdge[]
}

type ProjectFlowDiagramProps = {
  id: string
  title: string
  caption: string
  diagram: ProjectDiagram
}

export function ProjectFlowDiagram({
  id,
  title,
  caption,
  diagram,
}: ProjectFlowDiagramProps) {
  const graphId = `project-graph-${id}`
  const width = 960
  const top = 72
  const rowStep = 132
  const nodeHeight = 88
  const maxRows = Math.max(...diagram.groups.map((group) => group.nodes.length))
  const height = top + Math.max(maxRows, 1) * rowStep + 28
  const sidePadding = 54
  const nodeWidth = Math.min(
    208,
    (width - sidePadding * 2) / diagram.groups.length - 24,
  )
  const groupStep =
    diagram.groups.length > 1
      ? (width - sidePadding * 2 - nodeWidth) / (diagram.groups.length - 1)
      : 0
  const nodes = diagram.groups.flatMap((group, groupIndex) =>
    group.nodes.map((node, nodeIndex) => ({
      ...node,
      groupIndex,
      nodeIndex,
      x:
        diagram.groups.length > 1
          ? sidePadding + nodeWidth / 2 + groupIndex * groupStep
          : width / 2,
      y: top + nodeIndex * rowStep + nodeHeight / 2,
    })),
  )
  const nodesById = new Map(nodes.map((node) => [node.id, node]))
  const titleId = `${graphId}-title`
  const descriptionId = `${graphId}-description`

  return (
    <figure className="project-graph m-0 border-y border-[var(--portfolio-line)] py-6">
      <figcaption className="mb-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
        <div className="max-w-3xl">
          <span className="block text-sm font-semibold text-foreground">
            {title}
          </span>
          <span className="mt-1 block text-sm leading-6 text-[var(--portfolio-text-soft)]">
            {diagram.summary}
          </span>
        </div>
        <span className="pt-0.5 text-xs text-[var(--portfolio-text-soft)]">
          {caption}
        </span>
      </figcaption>

      <svg
        className="project-graph__svg hidden w-full overflow-visible md:block"
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={`${titleId} ${descriptionId}`}
      >
        <title id={titleId}>{title}</title>
        <desc id={descriptionId}>{diagram.summary}</desc>
        <defs>
          <marker
            id={`${graphId}-arrow`}
            markerWidth="8"
            markerHeight="8"
            refX="6"
            refY="4"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M 0 0 L 8 4 L 0 8 z" fill="var(--portfolio-accent)" />
          </marker>
        </defs>

        {diagram.groups.map((group, groupIndex) => {
          const x =
            diagram.groups.length > 1
              ? sidePadding + nodeWidth / 2 + groupIndex * groupStep
              : width / 2
          return (
            <text
              key={group.id}
              x={x}
              y="28"
              textAnchor="middle"
              className="project-graph__group"
            >
              {group.title}
            </text>
          )
        })}

        {diagram.edges.map((edge, index) => {
          const from = nodesById.get(edge.from)
          const to = nodesById.get(edge.to)
          if (!from || !to) return null

          if (from.groupIndex > to.groupIndex) return null
          const sameGroup = from.groupIndex === to.groupIndex
          const startX = sameGroup ? from.x : from.x + nodeWidth / 2 + 5
          const endX = sameGroup ? to.x : to.x - nodeWidth / 2 - 7
          const startY = sameGroup ? from.y + nodeHeight / 2 + 5 : from.y
          const endY = sameGroup ? to.y - nodeHeight / 2 - 7 : to.y
          if (sameGroup && endY <= startY) return null
          const distance = endX - startX
          const labelX = sameGroup
            ? from.x + nodeWidth / 2 + 8
            : (startX + endX) / 2
          const labelY = sameGroup
            ? (startY + endY) / 2
            : (from.y + to.y) / 2 - 9 - (index % 2) * 13
          return (
            <g key={`${edge.from}-${edge.to}-${index}`}>
              <path
                d={
                  sameGroup
                    ? `M ${startX} ${startY} C ${startX} ${startY + 10}, ${endX} ${endY - 10}, ${endX} ${endY}`
                    : `M ${startX} ${startY} C ${startX + distance * 0.45} ${startY}, ${endX - distance * 0.45} ${endY}, ${endX} ${endY}`
                }
                fill="none"
                stroke="var(--portfolio-accent)"
                strokeOpacity="0.72"
                strokeWidth="1.5"
                markerEnd={`url(#${graphId}-arrow)`}
              />
              <text
                x={labelX}
                y={labelY}
                textAnchor={sameGroup ? 'start' : 'middle'}
                className="project-graph__edge-label"
              >
                {edge.label}
              </text>
            </g>
          )
        })}

        {nodes.map((node) => (
          <g key={node.id}>
            <rect
              x={node.x - nodeWidth / 2}
              y={node.y - nodeHeight / 2}
              width={nodeWidth}
              height={nodeHeight}
              rx="3"
              fill="var(--portfolio-panel)"
              stroke="var(--portfolio-line)"
              strokeWidth="1.2"
            />
            <text
              x={node.x}
              y={node.y - 5}
              textAnchor="middle"
              className="project-graph__node-title"
            >
              {node.title}
            </text>
            <text
              x={node.x}
              y={node.y + 19}
              textAnchor="middle"
              className="project-graph__node-detail"
            >
              {node.detail}
            </text>
          </g>
        ))}
      </svg>

      <div className="project-graph__mobile grid gap-5 md:hidden">
        {diagram.groups.map((group) => (
          <section key={group.id} aria-labelledby={`${graphId}-${group.id}`}>
            <h3
              id={`${graphId}-${group.id}`}
              className="m-0 border-b border-[var(--portfolio-line)] pb-2 text-xs font-semibold tracking-[0.1em] text-[var(--portfolio-accent)] uppercase"
            >
              {group.title}
            </h3>
            <ul className="m-0 grid list-none gap-2 p-0 pt-3">
              {group.nodes.map((node) => (
                <li
                  key={node.id}
                  className="border border-[var(--portfolio-line)] bg-[var(--portfolio-panel)] px-3 py-3"
                >
                  <span className="block text-sm font-medium text-foreground">
                    {node.title}
                  </span>
                  <span className="mt-1 block text-xs text-[var(--portfolio-text-soft)]">
                    {node.detail}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <section aria-labelledby={`${graphId}-relations`}>
          <h3
            id={`${graphId}-relations`}
            className="m-0 border-b border-[var(--portfolio-line)] pb-2 text-xs font-semibold tracking-[0.1em] text-[var(--portfolio-accent)] uppercase"
          >
            {caption}
          </h3>
          <ul className="m-0 grid list-none gap-2 p-0 pt-3">
            {diagram.edges.map((edge, index) => {
              const from = nodesById.get(edge.from)
              const to = nodesById.get(edge.to)
              if (!from || !to) return null
              return (
                <li
                  key={`${edge.from}-${edge.to}-${index}`}
                  className="text-sm leading-6 text-[var(--portfolio-text-soft)]"
                >
                  <span className="font-medium text-foreground">
                    {from.title}
                  </span>{' '}
                  <span>{edge.label}</span>{' '}
                  <span className="font-medium text-foreground">
                    {to.title}
                  </span>
                </li>
              )
            })}
          </ul>
        </section>
      </div>

      <ol className="sr-only">
        {diagram.edges.map((edge, index) => {
          const from = nodesById.get(edge.from)
          const to = nodesById.get(edge.to)
          if (!from || !to) return null
          return (
            <li key={`${edge.from}-${edge.to}-${index}`}>
              {from.title}: {edge.label} {to.title}.
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
