import { useState } from "react";
import { UseCase } from "@/types/roi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown, ChevronRight } from "lucide-react";
import { sanitizeIntInput } from "@/utils/inputHelpers";

interface UseCasesSectionProps {
  useCases: UseCase[];
  onUseCaseChange: (id: string, field: keyof UseCase, value: boolean | string) => void;
}

export const UseCasesSection = ({ useCases, onUseCaseChange }: UseCasesSectionProps) => {
  const [openPackages, setOpenPackages] = useState<Record<string, boolean>>({
    MeviSense: true, // Open by default
    MeviFlow: false,
    MeviExpert: false,
  });

  const groupedUseCases = useCases.reduce((acc, uc) => {
    if (!acc[uc.package]) {
      acc[uc.package] = [];
    }
    acc[uc.package].push(uc);
    return acc;
  }, {} as Record<string, UseCase[]>);

  const togglePackage = (pkg: string) => {
    setOpenPackages((prev) => ({
      ...prev,
      [pkg]: !prev[pkg],
    }));
  };

  const getPackageColor = (pkg: string) => {
    switch (pkg) {
      case "MeviSense":
        return "bg-primary text-primary-foreground";
      case "MeviFlow":
        return "bg-accent text-accent-foreground";
      case "MeviExpert":
        return "bg-secondary text-secondary-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Fill in your inputs to calculate ROI</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(groupedUseCases).map(([packageName, cases]) => {
          const selectedCount = cases.filter((c) => c.selected).length;
          const isOpen = openPackages[packageName];

          return (
            <Collapsible
              key={packageName}
              open={isOpen}
              onOpenChange={() => togglePackage(packageName)}
            >
              <div className="rounded-lg bg-card/50">
                {/* <CollapsibleTrigger className="flex w-full items-center justify-between p-4 hover:bg-accent/5 transition-colors">
                  <div className="flex items-center gap-3">
                    {isOpen ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}
                    <Badge className={getPackageColor(packageName)}>
                      {packageName}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {selectedCount} of {cases.length} selected
                    </span>
                  </div>
                </CollapsibleTrigger> */}

                <CollapsibleContent>
                  <div className="space-y-2 p-0 pt-0">
                    {cases.map((useCase) => (
                      <div
                        key={useCase.id}
                        className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                      >
                        <Checkbox
                          id={useCase.id}
                          checked={useCase.selected}
                          onCheckedChange={(checked) =>
                            onUseCaseChange(useCase.id, "selected", checked === true)
                          }
                        />
                        <div className="flex-1 space-y-2">
                          <Label
                            htmlFor={useCase.id}
                            className="text-sm font-medium cursor-pointer"
                          >
                            {useCase.name}
                          </Label>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">
                                Time saved per user / day (min)
                              </Label>
                              <Input
                                type="text"
                                inputMode="numeric"
                                value={useCase.timeSavedPerDay}
                                onChange={(e) =>
                                  onUseCaseChange(
                                    useCase.id,
                                    "timeSavedPerDay",
                                    sanitizeIntInput(e.target.value)
                                  )
                                }
                                disabled={!useCase.selected}
                                className="h-8"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-xs text-muted-foreground">
                                Share of users affected (%)
                              </Label>
                              <Input
                                type="text"
                                inputMode="numeric"
                                value={useCase.shareOfUsers}
                                onChange={(e) =>
                                  onUseCaseChange(
                                    useCase.id,
                                    "shareOfUsers",
                                    sanitizeIntInput(e.target.value)
                                  )
                                }
                                disabled={!useCase.selected}
                                className="h-8"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          );
        })}
      </CardContent>
    </Card>
  );
};
