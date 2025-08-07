
// TODO LeftNav component .module.css ...
import React, {ReactElement, useState} from "react";
import styles from "./LeftNav.module.css";

interface Action {
    id: string;
    label: string;
    onClick: () => void;
}

interface NavItemProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

interface LeftNavProps {
    actions: Action[];
    children: ReactElement | ReactElement[];
}

interface NavContentWrapperProps {
    navId: string;
    activeNav?: string;
    children: ReactElement | ReactElement[];
}

const NavItem: React.FC<NavItemProps> = ({ label, isActive, onClick }) => (
    <li
        className={`${styles.navItem} ${isActive ? styles.active : ""}`}
        onClick={onClick}
    >
        {label}
    </li>
);

const LeftNav: React.FC<LeftNavProps> = ({ actions, children }) => {
    const [activeNav, setActiveNav] = useState<string>(actions[0]?.id || "");

    return (
        <div className={styles.layout}>
            <nav className={styles.sidebar}>
                <ul className={styles.navList}>
                    {actions.map((action) => (
                        <NavItem

                            key={action.id} // key is used here for React's reconciliation
                            label={action.label}
                            isActive={activeNav === action.id}
                            onClick={() => {
                                setActiveNav(action.id);
                                action.onClick();
                            }}
                        />
                    ))}
                </ul>
            </nav>
            <main className={styles.main}>
                {React.Children.map(children, (child) =>
                    React.cloneElement(child as React.ReactElement<any>, { activeNav })
                )}
            </main>
        </div>
    );
};

const NavContentWrapper: React.FC<NavContentWrapperProps> = ({ navId, activeNav, children }) => {
    if (activeNav !== navId) return null;
    return <>{children}</>;
};

export { LeftNav, NavContentWrapper };

