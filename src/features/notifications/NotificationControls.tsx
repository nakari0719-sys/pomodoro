import type { PermissionState } from "./browserNotifications";

interface NotificationControlsProps {
  permission: PermissionState;
  onEnable: () => void;
  onPreview: () => void;
}

const labels: Record<PermissionState, string> = {
  default: "未設定",
  denied: "拒否されています",
  granted: "有効",
  unsupported: "非対応"
};

export const NotificationControls = ({
  permission,
  onEnable,
  onPreview
}: NotificationControlsProps) => (
  <section aria-labelledby="notification-title" className="settings-card">
    <p className="eyebrow">SETTINGS</p>
    <h2 id="notification-title">通知の設定</h2>
    <p className="permission-state">
      <span className={`permission-dot permission-${permission}`} />
      ブラウザ通知：{labels[permission]}
    </p>
    {permission === "default" && (
      <button className="secondary-button full-width" onClick={onEnable} type="button">
        通知を有効にする
      </button>
    )}
    <button className="ghost-button full-width" onClick={onPreview} type="button">
      通知音を試聴
    </button>
  </section>
);
