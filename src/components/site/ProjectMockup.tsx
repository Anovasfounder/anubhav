import {
  ArrowUpRight,
  BatteryFull,
  Check,
  ChevronLeft,
  ChevronRight,
  Folder,
  Heart,
  House,
  Layers,
  MessageCircle,
  MousePointer2,
  Music,
  Receipt,
  Search,
  Sparkles,
  Users,
  Wifi,
} from "lucide-react";
import { mockups } from "@/content/site";

function WindowLights() {
  return (
    <span className="window-lights">
      <i />
      <i />
      <i />
    </span>
  );
}

function Workspace() {
  const data = mockups.quicklee;
  const icons = [Folder, Users, Receipt];
  return (
    <>
      <div className="finder-window">
        <div>
          <WindowLights />
          {icons.map((Icon, i) => (
            <span key={i}>
              <Icon />
              {data.sections[i]}
            </span>
          ))}
        </div>
        <div>
          <strong>
            <ChevronLeft />
            <ChevronRight />
            {data.title}
          </strong>
          <div className="mock-files">
            {data.folders.map((name) => (
              <span key={name}>
                <i />
                {name}
              </span>
            ))}
          </div>
          <div className="mock-receipt">
            <Check />
            {data.status}
          </div>
        </div>
      </div>
      <MousePointer2 className="mock-cursor" fill="currentColor" />
    </>
  );
}

function IconScreen() {
  const data = mockups.glossline;
  return (
    <div className="studio-display">
      <div>
        <WindowLights />
        <strong>{data.title}</strong>
        <small>{data.subtitle}</small>
        <span>
          <Search />
          {data.search}
        </span>
        <div>
          {[House, Heart, Layers, Music, Sparkles, MessageCircle].map((Icon, i) => (
            <i key={i}>
              <Icon fill="currentColor" />
            </i>
          ))}
        </div>
      </div>
    </div>
  );
}

function Wardrobe() {
  const data = mockups.univastra;
  return (
    <>
      <div className="lookbook">
        <div className="flex items-center justify-between">
          <strong>{data.label}</strong>
          <Heart />
        </div>
        <div className="flex gap-[1.6em]">
          {data.pieces.map((piece) => (
            <div key={piece.name}>
              <img src={piece.image} alt="" loading="lazy" />
              {piece.name}
            </div>
          ))}
        </div>
      </div>
      <div className="lookbook-title">
        <small>{data.category}</small>
        <em>{data.title}</em>
        <span>{data.location}</span>
      </div>
    </>
  );
}

function Property() {
  const data = mockups.innovest;
  return (
    <div className="property-window">
      <div>
        <WindowLights />
        <span>{data.address}</span>
        <Wifi />
        <BatteryFull />
      </div>
      <img src={data.image} loading="lazy" alt="" />
      <div>
        <small>{data.category}</small>
        <strong>{data.title}</strong>
        <span>
          {data.action}
          <ArrowUpRight />
        </span>
      </div>
    </div>
  );
}

const artwork = {
  quicklee: Workspace,
  glossline: IconScreen,
  univastra: Wardrobe,
  innovest: Property,
};

export function ProjectMockup({ slug }: { slug: keyof typeof artwork }) {
  const Scene = artwork[slug];
  return (
    <div className="mock-stage" aria-hidden="true">
      <div className="mock-scene" data-scene={slug}>
        <Scene />
      </div>
    </div>
  );
}
