import React, { useState, KeyboardEvent } from 'react';
import { X, Plus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SkillsSelectorProps {
  skills: string[];
  onSkillsChange: (skills: string[]) => void;
  placeholder?: string;
}

const commonSkills = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Java', 
  'AWS', 'Docker', 'Kubernetes', 'SQL', 'MongoDB', 'Git',
  'HTML/CSS', 'Vue.js', 'Angular', 'Express.js', 'Django', 'Spring Boot',
  'PostgreSQL', 'Redis', 'GraphQL', 'REST APIs', 'Microservices',
  'CI/CD', 'Agile', 'Scrum', 'Machine Learning', 'Data Analysis'
];

export const SkillsSelector: React.FC<SkillsSelectorProps> = ({
  skills,
  onSkillsChange,
  placeholder = "Type a skill and press Enter..."
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const filteredSuggestions = commonSkills.filter(
    skill => 
      skill.toLowerCase().includes(inputValue.toLowerCase()) &&
      !skills.includes(skill)
  );

  const addSkill = (skill: string) => {
    const trimmedSkill = skill.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      onSkillsChange([...skills, trimmedSkill]);
    }
    setInputValue('');
    setShowSuggestions(false);
  };

  const removeSkill = (skillToRemove: string) => {
    onSkillsChange(skills.filter(skill => skill !== skillToRemove));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(inputValue);
    } else if (e.key === 'Backspace' && !inputValue && skills.length > 0) {
      removeSkill(skills[skills.length - 1]);
    }
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <Input
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowSuggestions(true);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder={placeholder}
          className="pr-10"
        />
        <Plus className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div className="absolute z-10 w-full mt-1 bg-card border rounded-md shadow-elegant-md max-h-40 overflow-y-auto">
            {filteredSuggestions.slice(0, 8).map((skill) => (
              <button
                key={skill}
                onClick={() => addSkill(skill)}
                className="w-full px-3 py-2 text-left hover:bg-accent text-sm transition-colors"
              >
                {skill}
              </button>
            ))}
          </div>
        )}
      </div>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Badge
              key={skill}
              variant="secondary"
              className="flex items-center gap-1 pl-2 pr-1 py-1 bg-primary-light text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <span className="text-sm">{skill}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeSkill(skill)}
                className="h-4 w-4 p-0 hover:bg-transparent"
              >
                <X className="h-3 w-3" />
              </Button>
            </Badge>
          ))}
        </div>
      )}

      <div className="text-xs text-muted-foreground">
        {skills.length === 0 
          ? "Add relevant skills to improve analysis accuracy"
          : `${skills.length} skill${skills.length !== 1 ? 's' : ''} selected`
        }
      </div>
    </div>
  );
};