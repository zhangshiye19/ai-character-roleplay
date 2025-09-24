'use client';

import React, { useState, useEffect } from 'react';
import { Button, Card, Loading } from '@/components/ui';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

interface Character {
  id: string;
  name: string;
  description: string;
  category: string;
  avatar: string;
}

interface CharacterSelectorProps {
  selectedCharacter: Character | null;
  onCharacterSelect: (character: Character) => void;
  className?: string;
}

export const CharacterSelector: React.FC<CharacterSelectorProps> = ({
  selectedCharacter,
  onCharacterSelect,
  className,
}) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    loadCharacters();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const loadCharacters = async () => {
    try {
      const response = await fetch('/api/characters');
      if (response.ok) {
        const data = await response.json();
        setCharacters(data.characters);
        // 默认选择第一个角色
        if (data.characters.length > 0 && !selectedCharacter) {
          onCharacterSelect(data.characters[0]);
        }
      }
    } catch (error) {
      console.error('Failed to load characters:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCharacterSelect = (character: Character) => {
    onCharacterSelect(character);
    setIsOpen(false);
  };

  if (loading) {
    return (
      <div className={cn('flex items-center justify-center p-4', className)}>
        <Loading size="sm" />
      </div>
    );
  }

  return (
    <div className={cn('relative', className)}>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full justify-between"
      >
        <div className="flex items-center space-x-2">
          <div className="h-6 w-6 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <span className="text-xs font-medium text-blue-600 dark:text-blue-300">
              {selectedCharacter?.name.charAt(0) || '?'}
            </span>
          </div>
          <span>{selectedCharacter?.name || '选择角色'}</span>
        </div>
        <ChevronDownIcon
          className={cn('h-4 w-4 transition-transform', isOpen && 'rotate-180')}
        />
      </Button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 z-50 max-h-64 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg">
          <div className="p-2">
            {characters.map((character) => (
              <button
                key={character.id}
                onClick={() => handleCharacterSelect(character)}
                className={cn(
                  'w-full text-left p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors',
                  selectedCharacter?.id === character.id &&
                    'bg-gray-100 dark:bg-gray-700'
                )}
              >
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-300">
                      {character.name.charAt(0)}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-900 dark:text-gray-100">
                      {character.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                      {character.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
