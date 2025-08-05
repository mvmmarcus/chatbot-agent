import React from "react";

const createMockIcon = (name) => {
    const MockIcon = (props) => React.createElement("svg", { ...props, "data-testid": name });
    MockIcon.displayName = name;
    return MockIcon;
};

module.exports = new Proxy(
    {},
    {
        get: (_, name) => createMockIcon(name),
    }
);
