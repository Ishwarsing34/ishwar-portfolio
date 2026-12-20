import { GitHubCalendar } from "react-github-calendar";
import Section from "./Section";
import useTheme from "../hooks/useTheme";

const GitHubContributions = () => {
  const theme = useTheme();
  return (
    <Section label="Activity" title="GitHub contributions">
      <div className="overflow-x-auto rounded-xl border border-line bg-surface p-4 text-ink-2">
        <GitHubCalendar
          username="Ishwarsing34"
          blockSize={10}
          blockMargin={3}
          fontSize={12}
          colorScheme={theme}
          theme={{
            light: ["#ebebeb", "#d8b4fe", "#c084fc", "#a855f7", "#6b21a8"],
            dark: ["#1c1c1c", "#3b1d5c", "#6b21a8", "#a855f7", "#d8b4fe"],
          }}
        />
      </div>
    </Section>
  );
};

export default GitHubContributions;
