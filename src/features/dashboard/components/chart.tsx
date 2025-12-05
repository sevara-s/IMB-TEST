"use client"


import { Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

export const description = "A simple pie chart"

const chartData = [
  { browser: "cola", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "fanta", visitors: 200, fill: "var(--color-safari)" },
  { browser: "fuse tea", visitors: 187, fill: "var(--color-firefox)" },
  { browser: "red bull", visitors: 173, fill: "var(--color-edge)" },
  { browser: "energetic", visitors: 90, fill: "var(--color-other)" },
]

const chartConfig = {
  visitors: {
    label: "children",
  },
  chrome: {
    label: "elderly",
    color: "var(--chart-1)",
  },
 
} satisfies ChartConfig

export function ChartPieSimple() {
  return (
    <Card className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Pie Chart</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie data={chartData} dataKey="visitors" nameKey="browser" />
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
     
      </CardFooter>
    </Card>
  )
}
