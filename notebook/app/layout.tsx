import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daylight Calendar",
  description: "A calm space for your schedule.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <style>
          {`.dark-mode{background:#17151b;color:#f1edf5}.dark-mode .sidebar,.dark-mode .topbar{background:#211e27;border-color:#393440}.dark-mode .calendar-shell{background:#17151b}.dark-mode .calendar-card,.dark-mode .day-cell,.dark-mode .calendar-controls button,.dark-mode .view-button{background:#24212b;color:#f1edf5;border-color:#3b3644}.dark-mode .day-cell.muted{background:#1e1b24}.dark-mode .day-number{color:#d9d1df}.dark-mode .muted .day-number{color:#766d7e}.dark-mode .weekdays{border-color:#3b3644}.dark-mode .weekdays span,.dark-mode .breadcrumb,.dark-mode .eyebrow,.dark-mode .side-section,.dark-mode .selected-event small,.dark-mode .empty-copy{color:#a79eae}.dark-mode .nav-links a{color:#b6adbc}.dark-mode .nav-links a.active{background:#39304e;color:#fff}.dark-mode .selected-date-heading h2,.dark-mode .calendar-heading h1{color:#f1edf5}.dark-mode .calendar-heading h1 em{color:#847b8a}.dark-mode .focus-card{background:#302a43}.dark-mode .theme-toggle{background:#39304e;color:#fff;border-color:#5a4b77}.dark-mode .event-modal{background:#24212b;color:#f1edf5}.dark-mode .event-modal input,.dark-mode .event-modal select{background:#2b2733;color:#f1edf5;border-color:#4a4354}.modal-backdrop{
            position:fixed;
            inset:0;
            background:#27232666;
            display:grid;
            place-items:center;
            padding:20px;
            z-index:10}.event-modal{
              position:relative;
              background:#fff;
              width:min(420px,100%);
              border-radius:14px;
              padding:30px;
              box-shadow:0 20px 70px #332c3a33}.event-modal h2{
                font-family:Georgia,serif;
                font-weight:400;
                font-size:24px;
                margin:10px 0 24px}.event-modal label{
                  display:flex;
                  flex-direction:column;
                  gap:7px;
                  color:#77716e;
                  font-size:12px;
                  margin-top:16px}.event-modal input{
                    border:1px solid #e8e4df;
                    border-radius:7px;
                    padding:11px 12px;
                    font:inherit;
                    font-size:13px;
                    outline:none}.time-fields{display:flex;align-items:center;gap:6px}.time-fields input,.time-fields select{min-width:0;flex:1}.time-fields select{background:#fff;padding:8px 6px;font-size:12px}.time-fields span{color:#aaa5a2;font-size:11px}.modal-close{
                      position:absolute;
                      right:17px;
                      top:15px;
                      border:0;
                      background:none;
                      color:#aaa5a2;
                      font-size:22px}.modal-actions{
                        display:flex;
                        justify-content:flex-end;
                        gap:9px;
                        margin-top:25px}.category-button,.save-button{
                          border:1px solid #e8e4df;
                          border-radius:7px;
                          padding:10px 14px;
                          font-size:12px}.cancel-button{
                            background:#fff;
                            color:#77716e}.save-button{
                              background:#6e5aaa;
                              color:#fff;
                              border-color:#6e5aaa}.day-detail{min-height:280px}.detail-events{display:flex;flex-direction:column;gap:15px;margin:10px 0 24px}.detail-event{display:flex;align-items:center;gap:12px;padding:12px;background:#faf8ff;border-radius:8px}.detail-event div{display:flex;flex-direction:column;gap:4px}.detail-event small{color:#9b9693;font-size:12px}.empty-day{text-align:center;padding:15px 0 24px;color:#9b9693}.empty-day span{display:block;font-size:28px;color:#c7c0dc}.empty-day strong{display:block;color:#5e5a58;margin:10px 0 5px}.empty-day p{margin:0;font-size:12px}
          }`}
        </style>
        {children}
      </body>
    </html>
  );
}
