"use client";

import { cn } from "@workspace/ui";
import React, { useMemo, useRef, useEffect, useState } from "react";
import { Chart } from '@highcharts/react';
import type { Options } from 'highcharts';
import { Accessibility } from '@highcharts/react/options/Accessibility';

export function GenderChart({
    className,
    data,
}: {
    data: Array<{
        name: string;
        y: number;
        z: number;
        color: string;
        value: string;
        thickness: number;
    }>;
    className?: string
}) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [chartHeight, setChartHeight] = useState<number | undefined>(undefined);

    useEffect(() => {
        const updateSize = () => {
            if (containerRef.current) {
                const width = containerRef.current.offsetWidth;
                const maxHeight = 248;
                // Use the smaller of width or maxHeight to ensure chart fits
                setChartHeight(Math.min(width, maxHeight));
            }
        };

        updateSize();
        window.addEventListener('resize', updateSize);
        return () => window.removeEventListener('resize', updateSize);
    }, []);

    const chartOptions = useMemo(() => {
        // Calculate total for percentage calculation
        const total = data.reduce((sum, item) => sum + item.y, 0);

        // Transform data for Highcharts
        const seriesData = data.map((item) => ({
            name: item.name,
            y: item.y,
            color: item.color,
            custom: {
                value: item.value,
                percentage: ((item.y / total) * 100).toFixed(2),
            },
        }));

        return {
            chart: {
                type: 'pie',
                backgroundColor: 'transparent',
                height: chartHeight,
            },
            title: {
                text: undefined,
            },
            credits: {
                enabled: false,
            },
            tooltip: {
                enabled: false,
            },
            plotOptions: {
                pie: {
                    innerSize: '60%',
                    size: '80%',
                    center: ['50%', '50%'],
                    dataLabels: {
                        enabled: true,
                        distance: 20,
                        connectorWidth: 1,
                        connectorColor: '#666',
                        style: {
                            fontSize: '14px',
                            fontWeight: 'normal',
                            textOutline: 'none',
                        },
                        // eslint-disable-next-line @typescript-eslint/no-explicit-any
                        formatter: function (this: any) {
                            const point = this.point as Highcharts.Point & { custom?: { value: string; percentage: string } };
                            return `<b>${point.name}</b><br/>${point.custom?.value || ''}<br/>${point.custom?.percentage || ''}%`;
                        },
                    },
                    showInLegend: false,
                },
            },
            series: [{
                type: 'pie',
                name: 'Gender',
                data: seriesData,
            }],
            responsive: {
                rules: [{
                    condition: {
                        maxWidth: 640,
                    },
                    chartOptions: {
                        plotOptions: {
                            pie: {
                                dataLabels: {
                                    distance: 15,
                                    style: {
                                        fontSize: '12px',
                                    },
                                },
                            },
                        },
                    },
                }],
            },
        } as unknown as Options;
    }, [data, chartHeight]);

    return (
        <div
            ref={containerRef}
            className={cn(className, "w-full flex items-center justify-center")}
            style={{ maxHeight: '248px', maxWidth: '100%', overflow: 'hidden' }}
        >
            {chartHeight &&
                <>
                    <Chart options={chartOptions} />
                    <Accessibility />
                </>
            }
        </div>
    );
}