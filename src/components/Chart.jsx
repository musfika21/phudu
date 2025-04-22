import React from 'react';
import PropTypes from 'prop-types';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    ResponsiveContainer,
} from 'recharts';

const colors = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', 'red', 'pink'];

const getPath = (x, y, width, height) => {
    return `M${x},${y + height} C${x + width / 3},${y + height} ${x + width / 2},${y + height / 3} ${x + width / 2},${y} C${x + width / 2},${y + height / 3} ${x + (2 * width) / 3},${y + height} ${x + width},${y + height} Z`;
};

const TriangleBar = ({ fill = '#000', x = 0, y = 0, width = 0, height = 0 }) => {
    if (width === 0 || height === 0) return null;
    const path = getPath(x, y, width, height);
    return <path d={path} stroke="none" fill={fill} />;
};

const Chart = ({ displayBookings }) => {
    const dataWithColors = displayBookings.map((item, index) => ({
        ...item,
        fill: colors[index % colors.length],
    }));

    return (
        <div
            style={{
                backgroundColor: '#fff',
                borderRadius: '16px',
                padding: '20px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                width: '100%',

            }}
        >
            <ResponsiveContainer width="100%" height={300}>
                <BarChart
                    data={dataWithColors}
                    margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
                    background={{ fill: '#ffffff' }}
                >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Bar
                        dataKey="consultationFee"
                        shape={(props) => (
                            <TriangleBar {...props} fill={props.payload.fill} />
                        )}
                        label={{ position: 'top' }}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

Chart.propTypes = {
    displayBookings: PropTypes.arrayOf(
        PropTypes.shape({
            name: PropTypes.string.isRequired,
            consultationFee: PropTypes.number.isRequired,
        })
    ).isRequired,
};

export default Chart;
